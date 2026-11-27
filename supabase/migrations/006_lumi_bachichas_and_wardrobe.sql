-- ============================================================================
-- 006_lumi_bachichas_and_wardrobe.sql
-- 1. Moneda "Bachichas" y control diario del cofre en public.profiles.
-- 2. Protección de columnas en guard_profile_columns() y backfill inicial.
-- 3. Actualización de award_xp_from_session para otorgar Bachichas (XP/5).
-- 4. RPCs seguras: purchase_lumi_item, claim_daily_chest_bonus y
--    admin_set_student_bachichas.
-- ============================================================================

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS bachichas INTEGER NOT NULL DEFAULT 0 CHECK (bachichas >= 0),
  ADD COLUMN IF NOT EXISTS last_chest_date DATE;

-- Actualizar trigger de protección para cubrir bachichas y last_chest_date
CREATE OR REPLACE FUNCTION public.guard_profile_columns()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF auth.role() = 'service_role'
     OR current_setting('app.trusted_rpc', true) = 'on'
     OR public.is_admin() THEN
    RETURN NEW;
  END IF;

  IF NEW.username IS DISTINCT FROM OLD.username
     OR NEW.app_role IS DISTINCT FROM OLD.app_role
     OR NEW.account_status IS DISTINCT FROM OLD.account_status
     OR NEW.xp IS DISTINCT FROM OLD.xp
     OR NEW.level IS DISTINCT FROM OLD.level
     OR NEW.streak_count IS DISTINCT FROM OLD.streak_count
     OR NEW.streak_shields IS DISTINCT FROM OLD.streak_shields
     OR NEW.last_active_date IS DISTINCT FROM OLD.last_active_date
     OR NEW.bachichas IS DISTINCT FROM OLD.bachichas
     OR NEW.last_chest_date IS DISTINCT FROM OLD.last_chest_date THEN
    RAISE EXCEPTION 'Modificación directa no autorizada en columnas protegidas de profiles';
  END IF;

  RETURN NEW;
END;
$$;

-- Backfill inicial justo para usuarios que ya tenían XP acumulado
DO $$
BEGIN
  PERFORM set_config('app.trusted_rpc', 'on', true);
  UPDATE public.profiles
  SET bachichas = GREATEST(bachichas, FLOOR(xp / 5.0)::INTEGER)
  WHERE bachichas = 0 AND xp > 0;
END $$;

-- Actualizar award_xp_from_session para entregar Bachichas junto con el XP
CREATE OR REPLACE FUNCTION public.award_xp_from_session(
  p_source_type public.xp_source_type,
  p_source_ref TEXT,
  p_raw_xp INTEGER,
  p_session_nonce UUID
)
RETURNS TABLE (new_xp INTEGER, new_level INTEGER, granted_xp INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_status public.account_status;
  v_today_xp INTEGER;
  v_clamped_xp INTEGER;
  v_daily_cap CONSTANT INTEGER := 1500;
  v_session_cap CONSTANT INTEGER := 150;
  v_final_xp INTEGER;
  v_bachichas INTEGER := 0;
  v_new_total INTEGER;
  v_new_lvl INTEGER;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  IF p_source_type IN ('shield_purchase', 'admin_adjust') THEN
    RAISE EXCEPTION 'Tipo de origen no permitido en esta RPC';
  END IF;

  SELECT account_status INTO v_status
  FROM public.profiles
  WHERE id = v_uid;

  IF v_status IS DISTINCT FROM 'active' THEN
    RAISE EXCEPTION 'Cuenta inactiva o inexistente';
  END IF;

  IF EXISTS (SELECT 1 FROM public.xp_ledger WHERE session_nonce = p_session_nonce) THEN
    SELECT p.xp, p.level, 0
      INTO new_xp, new_level, granted_xp
    FROM public.profiles p
    WHERE p.id = v_uid;
    RETURN NEXT;
    RETURN;
  END IF;

  v_clamped_xp := LEAST(v_session_cap, GREATEST(0, COALESCE(p_raw_xp, 0)));

  SELECT COALESCE(SUM(delta_xp), 0) INTO v_today_xp
  FROM public.xp_ledger
  WHERE user_id = v_uid
    AND delta_xp > 0
    AND source_type <> 'admin_adjust'
    AND created_at >= date_trunc('day', now());

  v_final_xp := LEAST(v_clamped_xp, GREATEST(0, v_daily_cap - v_today_xp));

  INSERT INTO public.xp_ledger (user_id, delta_xp, source_type, source_ref, session_nonce)
  VALUES (v_uid, v_final_xp, p_source_type, left(COALESCE(p_source_ref, ''), 120), p_session_nonce);

  IF v_final_xp > 0 THEN
    v_bachichas := GREATEST(1, ROUND(v_final_xp / 5.0)::INTEGER);
    INSERT INTO public.activity_log (user_id, action, xp_earned)
    VALUES (v_uid, p_source_type::TEXT || ':' || left(COALESCE(p_source_ref, 'session'), 80), v_final_xp);
  END IF;

  PERFORM set_config('app.trusted_rpc', 'on', true);

  UPDATE public.profiles
  SET xp = xp + v_final_xp,
      level = public.compute_level(xp + v_final_xp),
      bachichas = bachichas + v_bachichas
  WHERE id = v_uid
  RETURNING xp, level INTO v_new_total, v_new_lvl;

  new_xp := v_new_total;
  new_level := v_new_lvl;
  granted_xp := v_final_xp;
  RETURN NEXT;
END;
$$;

-- Comprar accesorio de Lumi con Bachichas (idempotente y seguro en servidor)
CREATE OR REPLACE FUNCTION public.purchase_lumi_item(
  p_item_id TEXT,
  p_price INTEGER
)
RETURNS TABLE (new_bachichas INTEGER, owned JSONB)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_clean_id TEXT := trim(COALESCE(p_item_id, ''));
  v_bachichas INTEGER;
  v_adv_meta JSONB;
  v_lumi JSONB;
  v_owned JSONB;
  v_new_owned JSONB;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  IF char_length(v_clean_id) < 2 OR char_length(v_clean_id) > 48 THEN
    RAISE EXCEPTION 'Identificador de accesorio inválido';
  END IF;

  IF p_price IS NULL OR p_price < 0 OR p_price > 5000 THEN
    RAISE EXCEPTION 'Precio inválido';
  END IF;

  SELECT p.bachichas INTO v_bachichas
  FROM public.profiles p
  WHERE p.id = v_uid AND p.account_status = 'active'
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil no encontrado o inactivo';
  END IF;

  INSERT INTO public.student_progress (user_id)
  VALUES (v_uid)
  ON CONFLICT (user_id) DO NOTHING;

  SELECT COALESCE(sp.adv_meta, '{}'::jsonb) INTO v_adv_meta
  FROM public.student_progress sp
  WHERE sp.user_id = v_uid
  FOR UPDATE;

  v_lumi := COALESCE(v_adv_meta->'lumi', '{}'::jsonb);
  v_owned := COALESCE(v_lumi->'owned', '[]'::jsonb);
  IF jsonb_typeof(v_owned) <> 'array' THEN
    v_owned := '[]'::jsonb;
  END IF;

  -- Idempotencia: si ya lo tiene en propiedad, no vuelve a cobrar
  IF v_owned @> to_jsonb(v_clean_id) THEN
    new_bachichas := v_bachichas;
    owned := v_owned;
    RETURN NEXT;
    RETURN;
  END IF;

  IF v_bachichas < p_price THEN
    RAISE EXCEPTION 'No tienes suficientes Bachichas';
  END IF;

  v_new_owned := v_owned || to_jsonb(v_clean_id);
  v_lumi := jsonb_set(v_lumi, '{owned}', v_new_owned, true);
  v_adv_meta := jsonb_set(v_adv_meta, '{lumi}', v_lumi, true);

  PERFORM set_config('app.trusted_rpc', 'on', true);

  UPDATE public.profiles
  SET bachichas = bachichas - p_price
  WHERE id = v_uid
  RETURNING bachichas INTO new_bachichas;

  UPDATE public.student_progress
  SET adv_meta = v_adv_meta
  WHERE user_id = v_uid;

  owned := v_new_owned;
  RETURN NEXT;
END;
$$;

-- Recompensa diaria del Cofre (+25 Bachichas y +1 escudo si < 3)
CREATE OR REPLACE FUNCTION public.claim_daily_chest_bonus()
RETURNS TABLE (
  new_bachichas INTEGER,
  new_shields INTEGER,
  granted_bachichas INTEGER,
  granted_shield BOOLEAN
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_bachichas INTEGER;
  v_shields INTEGER;
  v_last DATE;
  v_grant_b INTEGER := 25;
  v_grant_s BOOLEAN := false;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  SELECT p.bachichas, p.streak_shields, p.last_chest_date
    INTO v_bachichas, v_shields, v_last
  FROM public.profiles p
  WHERE p.id = v_uid AND p.account_status = 'active'
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil no encontrado o inactivo';
  END IF;

  IF v_last = CURRENT_DATE THEN
    new_bachichas := v_bachichas;
    new_shields := v_shields;
    granted_bachichas := 0;
    granted_shield := false;
    RETURN NEXT;
    RETURN;
  END IF;

  IF COALESCE(v_shields, 0) < 3 THEN
    v_shields := COALESCE(v_shields, 0) + 1;
    v_grant_s := true;
  END IF;

  PERFORM set_config('app.trusted_rpc', 'on', true);

  UPDATE public.profiles
  SET bachichas = bachichas + v_grant_b,
      streak_shields = v_shields,
      last_chest_date = CURRENT_DATE
  WHERE id = v_uid
  RETURNING bachichas, streak_shields INTO new_bachichas, new_shields;

  granted_bachichas := v_grant_b;
  granted_shield := v_grant_s;
  RETURN NEXT;
END;
$$;

-- Ajuste de Bachichas desde Consola Admin
CREATE OR REPLACE FUNCTION public.admin_set_student_bachichas(
  p_student_id UUID,
  p_new_bachichas INTEGER
)
RETURNS TABLE (new_bachichas INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'No autenticado';
  END IF;

  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Solo administradores pueden modificar las Bachichas';
  END IF;

  IF p_new_bachichas IS NULL OR p_new_bachichas < 0 THEN
    RAISE EXCEPTION 'Las Bachichas deben ser mayores o iguales a 0';
  END IF;

  PERFORM set_config('app.trusted_rpc', 'on', true);

  UPDATE public.profiles
  SET bachichas = p_new_bachichas
  WHERE id = p_student_id
  RETURNING bachichas INTO new_bachichas;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil no encontrado';
  END IF;

  RETURN NEXT;
END;
$$;

REVOKE ALL ON FUNCTION public.award_xp_from_session(public.xp_source_type, TEXT, INTEGER, UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.purchase_lumi_item(TEXT, INTEGER) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.claim_daily_chest_bonus() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.admin_set_student_bachichas(UUID, INTEGER) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.award_xp_from_session(public.xp_source_type, TEXT, INTEGER, UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.purchase_lumi_item(TEXT, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.claim_daily_chest_bonus() TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_set_student_bachichas(UUID, INTEGER) TO authenticated;
