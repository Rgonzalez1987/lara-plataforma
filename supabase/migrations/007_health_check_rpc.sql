-- ============================================================================
-- 007_health_check_rpc.sql
-- RPC mínima de solo lectura para keep-alive (evita pausa automática tras 7 días
-- de inactividad en Supabase Free). No accede a ninguna tabla ni expone datos.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.health_check()
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT pg_catalog.jsonb_build_object(
    'status', 'ok',
    'checked_at', pg_catalog.now()
  );
$$;

REVOKE ALL ON FUNCTION public.health_check() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.health_check() TO anon, authenticated;
