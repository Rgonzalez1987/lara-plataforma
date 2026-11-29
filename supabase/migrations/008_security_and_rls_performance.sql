-- ============================================================================
-- 008_security_and_rls_performance.sql
-- Endurecimiento de seguridad y optimización de rendimiento RLS (P1):
-- 1. Fija search_path en 4 funciones (Security Advisor 0011).
-- 2. Revoca EXECUTE a PUBLIC/anon en 4 helpers SECURITY DEFINER (Security Advisor 0028).
-- 3. Envuelve auth.uid() como (SELECT auth.uid()) en las 13 políticas RLS vía ALTER POLICY (Performance Advisor 0003).
-- 4. Añade índice a la FK challenges.winner_id (Performance Advisor 0001).
-- ============================================================================

-- 1. Fijar search_path sin alterar el cuerpo de las funciones
ALTER FUNCTION public.touch_updated_at() SET search_path = public, pg_temp;
ALTER FUNCTION public.compute_level(integer) SET search_path = public, pg_temp;
ALTER FUNCTION public.guard_profile_columns() SET search_path = public, pg_temp;
ALTER FUNCTION public.guard_student_progress_columns() SET search_path = public, pg_temp;

-- 2. Restringir helpers SECURITY DEFINER para que anon no pueda invocarlos vía RPC
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.is_guardian_of(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_guardian_of(uuid) TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.is_family_member(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_family_member(uuid) TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.are_friends(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.are_friends(uuid, uuid) TO authenticated, service_role;

-- 3. Optimizar las 13 políticas RLS en sitio con (SELECT auth.uid())
ALTER POLICY activity_log_select ON public.activity_log
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_guardian_of(user_id)
    OR public.is_admin()
  );

ALTER POLICY challenges_select ON public.challenges
  USING (
    challenger_id = (SELECT auth.uid())
    OR opponent_id = (SELECT auth.uid())
    OR public.is_admin()
  );

ALTER POLICY family_members_select ON public.family_members
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_guardian_of(user_id)
    OR public.is_admin()
  );

ALTER POLICY friendships_select ON public.friendships
  USING (
    requester_id = (SELECT auth.uid())
    OR addressee_id = (SELECT auth.uid())
    OR public.is_admin()
  );

ALTER POLICY friendships_insert ON public.friendships
  WITH CHECK (
    requester_id = (SELECT auth.uid())
    AND status = 'pending'::public.friendship_status
  );

ALTER POLICY friendships_update ON public.friendships
  USING (
    addressee_id = (SELECT auth.uid())
    OR requester_id = (SELECT auth.uid())
  )
  WITH CHECK (
    (
      addressee_id = (SELECT auth.uid())
      AND status = ANY (ARRAY['accepted'::public.friendship_status, 'blocked'::public.friendship_status])
    )
    OR (
      requester_id = (SELECT auth.uid())
      AND status = 'pending'::public.friendship_status
    )
  );

ALTER POLICY friendships_delete ON public.friendships
  USING (
    requester_id = (SELECT auth.uid())
    OR addressee_id = (SELECT auth.uid())
    OR public.is_admin()
  );

ALTER POLICY profiles_select ON public.profiles
  USING (
    id = (SELECT auth.uid())
    OR public.is_guardian_of(id)
    OR public.is_admin()
  );

ALTER POLICY profiles_update_self ON public.profiles
  USING (
    id = (SELECT auth.uid())
    AND account_status = 'active'::public.account_status
  )
  WITH CHECK (
    id = (SELECT auth.uid())
    AND account_status = 'active'::public.account_status
  );

ALTER POLICY student_progress_select ON public.student_progress
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_guardian_of(user_id)
    OR public.is_admin()
  );

ALTER POLICY student_progress_insert ON public.student_progress
  WITH CHECK (
    user_id = (SELECT auth.uid())
    OR public.is_admin()
  );

ALTER POLICY student_progress_update ON public.student_progress
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_guardian_of(user_id)
    OR public.is_admin()
  )
  WITH CHECK (
    user_id = (SELECT auth.uid())
    OR public.is_guardian_of(user_id)
    OR public.is_admin()
  );

ALTER POLICY xp_ledger_select ON public.xp_ledger
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_guardian_of(user_id)
    OR public.is_admin()
  );

-- 4. Índice para FK challenges.winner_id
CREATE INDEX IF NOT EXISTS challenges_winner_id_idx ON public.challenges (winner_id);
