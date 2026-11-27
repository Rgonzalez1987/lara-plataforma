import { escapeHtml, sanitizePedagogicalHtml } from './core/sanitize';
import { getSupabaseClient } from './core/supabase';
import { getCurrentProfile, loginWithUsername, logout } from './services/auth.service';
import {
  adminAdjustStreakShields,
  adminCreateUser,
  adminDeleteUser,
  adminSetStudentBachichas,
  adminSetStudentXp,
  adminUpdateUserPassword,
  getFamilyMembers,
  setRecommendedMissions,
} from './services/family.service';
import {
  awardXpFromSession,
  buyStreakShield,
  claimDailyChestBonus,
  loadStudentProgress,
  purchaseLumiItem,
  saveStudentProgress,
  syncDailyStreak,
} from './services/progress.service';
import { createChallenge, getLeaderboard, submitChallengeScore } from './services/social.service';
import { adminGetUsageSummary, recordAppUsage } from './services/usage.service';

const sb = getSupabaseClient();

const LaraSec = {
  loginWithUsername,
  logout,
  getCurrentProfile,
  awardXpFromSession,
  buyStreakShield,
  claimDailyChestBonus,
  purchaseLumiItem,
  syncDailyStreak,
  loadStudentProgress,
  saveStudentProgress,
  getLeaderboard,
  createChallenge,
  submitChallengeScore,
  adminCreateUser,
  adminDeleteUser,
  adminUpdateUserPassword,
  adminSetStudentXp,
  adminSetStudentBachichas,
  adminAdjustStreakShields,
  getFamilyMembers,
  setRecommendedMissions,
  recordAppUsage,
  adminGetUsageSummary,
};

declare global {
  interface Window {
    sb?: ReturnType<typeof getSupabaseClient>;
    LaraSec?: typeof LaraSec;
    escapeHtml?: typeof escapeHtml;
    sanitizePedagogicalHtml?: typeof sanitizePedagogicalHtml;
  }
}

window.sb = sb;
window.LaraSec = LaraSec;
window.escapeHtml = escapeHtml;
window.sanitizePedagogicalHtml = sanitizePedagogicalHtml;
