-- ============================================================================
-- 005_admin_xp_and_usage_time.sql
-- 1. Backfill e INSERT en student_progress para que el progreso en la nube
--    siempre exista y sea visible al supervisar desde admin.
-- 2. Política UPDATE para admin en profiles + RPCs seguras para ajustar XP
--    y protectores de racha con auditoría en xp_ledger.
-- 3. Tabla user_usage_daily (lectura exclusiva de admin) + RPCs de registro
--    silencioso y resumen por usuario.
-- ============================================================================

-- 1. Backfill de student_progress para perfiles existentes sin fila
INSERT INTO public.student_progress (user_id)
SELECT id FROM public.profiles
ON CONFLICT (user_id) DO NOTHING;

DROP POLICY IF EXISTS "student_progress_insert" ON public.student_progress;
CREATE POLICY "student_progress_insert" ON public.student_progress
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() OR public.is_admin());

-- 2. Política UPDATE en profiles para administradores
DROP POLICY IF EXISTS "profiles_update_admin" ON public.profiles;
CREATE POLICY "profiles_update_admin" ON public.profiles
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 3. RPC segura para que el administrador modifique el XP de un alumno
CREATE OR REPLACE FUNCTION public.admin_set_student_xp(
  p_student_id UUID,
  p_new_xp INTEGER
)
RETURNS TABLE (new_xp INTEGER, new_level INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_old_xp INTEGER;
  v_delta INTEGER;
  v_new_lvl INTEGER;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Solo administradores pueden modificar el XP';
  END IF;

  IF p_new_xp IS NULL OR p_new_xp < 0 THEN
    RAISE EXCEPTION 'El XP debe ser un número mayor o igual a 0';
  END IF;

  SELECT xp INTO v_old_xp
  FROM public.profiles
  WHERE id = p_student_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil no encontrado';
  END IF;

  v_delta := p_new_xp - v_old_xp;
  v_new_lvl := public.compute_level(p_new_xp);

  IF v_delta <> 0 THEN
    INSERT INTO public.xp_ledger (user_id, delta_xp, source_type, source_ref, session_nonce)
    VALUES (
      p_student_id,
      v_delta,
      'admin_adjust',
      'admin:' || auth.uid()::TEXT,
      gen_random_uuid()
    );
  END IF;

  PERFORM set_config('app.trusted_rpc', 'on', true);

  UPDATE public.profiles
  SET xp = p_new_xp,
      level = v_new_lvl
  WHERE id = p_student_id
  RETURNING xp, level INTO new_xp, new_level;

  RETURN NEXT;
END;
$$;

-- 4. RPC segura para ajustar protectores de racha desde admin (respetando 0..3)
CREATE OR REPLACE FUNCTION public.admin_adjust_streak_shields(
  p_student_id UUID,
  p_delta INTEGER
)
RETURNS TABLE (new_shields INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_curr INTEGER;
  v_target INTEGER;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Solo administradores pueden ajustar protectores';
  END IF;

  SELECT streak_shields INTO v_curr
  FROM public.profiles
  WHERE id = p_student_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil no encontrado';
  END IF;

  v_target := LEAST(3, GREATEST(0, COALESCE(v_curr, 0) + COALESCE(p_delta, 0)));

  PERFORM set_config('app.trusted_rpc', 'on', true);

  UPDATE public.profiles
  SET streak_shields = v_target
  WHERE id = p_student_id
  RETURNING streak_shields INTO new_shields;

  RETURN NEXT;
END;
$$;

-- 5. Tabla de tiempo de uso diario por usuario (visible exclusivamente para admin)
CREATE TABLE IF NOT EXISTS public.user_usage_daily (
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  usage_date DATE NOT NULL DEFAULT CURRENT_DATE,
  seconds_spent INTEGER NOT NULL DEFAULT 0 CHECK (seconds_spent >= 0 AND seconds_spent <= 86400),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, usage_date)
);

CREATE INDEX IF NOT EXISTS user_usage_daily_date_idx
  ON public.user_usage_daily (usage_date DESC);

DROP TRIGGER IF EXISTS trg_user_usage_daily_updated_at ON public.user_usage_daily;
CREATE TRIGGER trg_user_usage_daily_updated_at
  BEFORE UPDATE ON public.user_usage_daily
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.user_usage_daily ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "user_usage_daily_select_admin" ON public.user_usage_daily;
CREATE POLICY "user_usage_daily_select_admin" ON public.user_usage_daily
  FOR SELECT TO authenticated
  USING (public.is_admin());

GRANT ALL PRIVILEGES ON TABLE public.user_usage_daily TO service_role;
GRANT SELECT ON TABLE public.user_usage_daily TO authenticated;

-- 6. RPC silenciosa para registrar uso activo de la app (solo usuarios no-admin activos)
CREATE OR REPLACE FUNCTION public.record_app_usage(p_seconds INTEGER)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_role public.app_role;
  v_status public.account_status;
  v_inc INTEGER;
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  SELECT app_role, account_status
    INTO v_role, v_status
  FROM public.profiles
  WHERE id = v_uid;

  IF NOT FOUND OR v_status IS DISTINCT FROM 'active' OR v_role = 'admin' THEN
    RETURN;
  END IF;

  v_inc := LEAST(300, GREATEST(0, COALESCE(p_seconds, 0)));
  IF v_inc <= 0 THEN
    RETURN;
  END IF;

  INSERT INTO public.user_usage_daily (user_id, usage_date, seconds_spent)
  VALUES (v_uid, CURRENT_DATE, v_inc)
  ON CONFLICT (user_id, usage_date) DO UPDATE
  SET seconds_spent = LEAST(86400, public.user_usage_daily.seconds_spent + EXCLUDED.seconds_spent),
      updated_at = now();
END;
$$;

-- 7. RPC de resumen de uso para la consola de administración
CREATE OR REPLACE FUNCTION public.admin_get_usage_summary()
RETURNS TABLE (
  user_id UUID,
  total_seconds BIGINT,
  today_seconds BIGINT,
  last_7d_seconds BIGINT,
  last_usage_at TIMESTAMPTZ
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Solo administradores pueden consultar el tiempo de uso';
  END IF;

  RETURN QUERY
  SELECT
    u.user_id,
    COALESCE(SUM(u.seconds_spent), 0)::BIGINT,
    COALESCE(SUM(CASE WHEN u.usage_date = CURRENT_DATE THEN u.seconds_spent ELSE 0 END), 0)::BIGINT,
    COALESCE(SUM(CASE WHEN u.usage_date >= CURRENT_DATE - 6 THEN u.seconds_spent ELSE 0 END), 0)::BIGINT,
    MAX(u.updated_at)
  FROM public.user_usage_daily u
  GROUP BY u.user_id;
END;
$$;

-- 8. Permisos de ejecución explícitos
REVOKE ALL ON FUNCTION public.admin_set_student_xp(UUID, INTEGER) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.admin_adjust_streak_shields(UUID, INTEGER) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.record_app_usage(INTEGER) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.admin_get_usage_summary() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.admin_set_student_xp(UUID, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_adjust_streak_shields(UUID, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.record_app_usage(INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_get_usage_summary() TO authenticated;
