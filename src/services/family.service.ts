import type { AppRole, FamilyMemberRole, Profile, StudentProgress } from '../types/database';
import { invokeEdgeFunction, requireSupabase } from './supabase-helpers';

export interface FamilyMemberWithProfile {
  id: string;
  family_id: string;
  user_id: string;
  member_role: FamilyMemberRole;
  profile: Profile | null;
}

export interface AdminCreateUserInput {
  familyId?: string;
  username: string;
  password: string;
  displayName?: string;
  grade?: string;
  avatar?: string;
  appRole: AppRole;
  newFamilyName?: string;
}

export async function getFamilyMembers(): Promise<FamilyMemberWithProfile[]> {
  const sb = requireSupabase();
  const { data, error } = await sb
    .from('family_members')
    .select('id, family_id, user_id, member_role, profile:profiles(*)')
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((row) => ({
    id: String(row.id),
    family_id: String(row.family_id),
    user_id: String(row.user_id),
    member_role: row.member_role as FamilyMemberRole,
    profile: (Array.isArray(row.profile) ? row.profile[0] : row.profile) as Profile | null,
  }));
}

export async function getStudentProgressForGuardian(studentId: string): Promise<StudentProgress | null> {
  const sb = requireSupabase();
  const { data, error } = await sb
    .from('student_progress')
    .select('*')
    .eq('user_id', studentId)
    .maybeSingle<StudentProgress>();

  if (error) {
    throw new Error(error.message);
  }
  return data ?? null;
}

export async function setRecommendedMissions(studentId: string, missionIds: number[]): Promise<void> {
  const sb = requireSupabase();
  const { error } = await sb.rpc('set_recommended_missions', {
    p_student_id: studentId,
    p_missions: missionIds,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function adminCreateUser(
  input: AdminCreateUserInput,
): Promise<{ id: string; username: string; appRole: AppRole; familyId: string | null }> {
  return invokeEdgeFunction('admin-create-user', { ...input });
}

export async function adminDeleteUser(userId: string): Promise<{ ok: boolean; id: string }> {
  return invokeEdgeFunction('admin-delete-user', { userId });
}

export async function adminUpdateUserPassword(
  userId: string,
  password: string,
): Promise<{ ok: boolean; id: string }> {
  return invokeEdgeFunction('admin-update-password', { userId, password });
}

export async function adminSetStudentXp(
  studentId: string,
  newXp: number,
): Promise<{ new_xp: number; new_level: number }> {
  const sb = requireSupabase();
  const { data, error } = await sb.rpc('admin_set_student_xp', {
    p_student_id: studentId,
    p_new_xp: Math.max(0, Math.round(newXp)),
  });

  if (error) {
    throw new Error(error.message);
  }

  const row = Array.isArray(data)
    ? (data[0] as { new_xp: number; new_level: number } | undefined)
    : (data as { new_xp: number; new_level: number } | null);
  if (!row) {
    throw new Error('Respuesta inválida al modificar XP');
  }
  return row;
}

export async function adminAdjustStreakShields(
  studentId: string,
  delta: number,
): Promise<{ new_shields: number }> {
  const sb = requireSupabase();
  const { data, error } = await sb.rpc('admin_adjust_streak_shields', {
    p_student_id: studentId,
    p_delta: Math.round(delta),
  });

  if (error) {
    throw new Error(error.message);
  }

  const row = Array.isArray(data)
    ? (data[0] as { new_shields: number } | undefined)
    : (data as { new_shields: number } | null);
  if (!row) {
    throw new Error('Respuesta inválida al ajustar protectores');
  }
  return row;
}

export async function adminSetStudentBachichas(
  studentId: string,
  newBachichas: number,
): Promise<{ new_bachichas: number }> {
  const sb = requireSupabase();
  const { data, error } = await sb.rpc('admin_set_student_bachichas', {
    p_student_id: studentId,
    p_new_bachichas: Math.max(0, Math.round(newBachichas)),
  });

  if (error) {
    throw new Error(error.message);
  }

  const row = Array.isArray(data)
    ? (data[0] as { new_bachichas: number } | undefined)
    : (data as { new_bachichas: number } | null);
  if (!row) {
    throw new Error('Respuesta inválida al modificar Bachichas');
  }
  return row;
}
