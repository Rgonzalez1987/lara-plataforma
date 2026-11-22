import { corsHeaders, jsonResponse } from '../_shared/cors.ts';
import { getAdminClient, getCallerUser } from '../_shared/supabase.ts';

interface AdminUpdatePasswordBody {
  userId?: string;
  password?: string;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Método no permitido' }, 405);
  }

  try {
    const admin = getAdminClient();
    const caller = await getCallerUser(req, admin);
    if (!caller) {
      return jsonResponse({ error: 'No autenticado' }, 401);
    }

    const { data: callerProfile } = await admin
      .from('profiles')
      .select('app_role, account_status')
      .eq('id', caller.id)
      .maybeSingle();

    if (!callerProfile || callerProfile.app_role !== 'admin' || callerProfile.account_status !== 'active') {
      return jsonResponse({ error: 'Solo administradores pueden cambiar contraseñas' }, 403);
    }

    const body = (await req.json()) as AdminUpdatePasswordBody;
    const userId = (body.userId ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!UUID_RE.test(userId)) {
      return jsonResponse({ error: 'ID de usuario inválido' }, 400);
    }
    if (password.length < 8) {
      return jsonResponse({ error: 'La contraseña debe tener al menos 8 caracteres' }, 400);
    }

    const { error: updErr } = await admin.auth.admin.updateUserById(userId, { password });
    if (updErr) {
      return jsonResponse({ error: `No se pudo actualizar la contraseña: ${updErr.message}` }, 400);
    }

    return jsonResponse({ ok: true, id: userId }, 200);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error interno';
    return jsonResponse({ error: msg }, 500);
  }
});
