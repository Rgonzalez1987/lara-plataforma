import type { UserUsageSummary } from '../types/database';
import { requireSupabase } from './supabase-helpers';

/**
 * Registra de forma incremental el tiempo de uso activo en primer plano del usuario autenticado.
 * Los administradores y cuentas inactivas son ignorados en servidor.
 */
export async function recordAppUsage(seconds: number): Promise<void> {
  const clamped = Math.min(300, Math.max(0, Math.round(seconds)));
  if (clamped < 1) {
    return;
  }

  const sb = requireSupabase();
  const { error } = await sb.rpc('record_app_usage', {
    p_seconds: clamped,
  });

  if (error) {
    throw new Error(error.message);
  }
}

/**
 * Obtiene el resumen de tiempo de uso por usuario (solo disponible para administradores).
 */
export async function adminGetUsageSummary(): Promise<UserUsageSummary[]> {
  const sb = requireSupabase();
  const { data, error } = await sb.rpc('admin_get_usage_summary');

  if (error) {
    throw new Error(error.message);
  }

  const rows = Array.isArray(data) ? data : [];
  return rows.map((row) => ({
    user_id: String((row as Record<string, unknown>).user_id ?? ''),
    total_seconds: Number((row as Record<string, unknown>).total_seconds) || 0,
    today_seconds: Number((row as Record<string, unknown>).today_seconds) || 0,
    last_7d_seconds: Number((row as Record<string, unknown>).last_7d_seconds) || 0,
    last_usage_at: (row as Record<string, unknown>).last_usage_at
      ? String((row as Record<string, unknown>).last_usage_at)
      : null,
  }));
}
