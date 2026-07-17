import {
  getFounderLevel,
  getLevelProgress,
  getNextLevel,
  getRemainingXP,
} from "./levels";

export const XP_REWARDS = {
  TASK_COMPLETED: 25,
  HIGH_PRIORITY_TASK: 40,
  MEDIUM_PRIORITY_TASK: 30,
  LOW_PRIORITY_TASK: 20,

  DAILY_STREAK: 10,

  WEEKLY_GOAL: 100,

  BADGE_UNLOCK: 50,

  PROJECT_COMPLETED: 250,
} as const;

export type XPReward =
  keyof typeof XP_REWARDS;

/**
 * Returns the XP reward
 * for a given action.
 */
export function getXPReward(
  action: XPReward
): number {
  return XP_REWARDS[action];
}

/**
 * Adds XP.
 */
export function awardXP(
  currentXP: number,
  amount: number
): number {
  return Math.max(
    0,
    currentXP + amount
  );
}

/**
 * Removes XP.
 */
export function removeXP(
  currentXP: number,
  amount: number
): number {
  return Math.max(
    0,
    currentXP - amount
  );
}

/**
 * Complete founder progress
 * information.
 */
export function getFounderProgress(
  xp: number
) {
  const current =
    getFounderLevel(xp);

  const next =
    getNextLevel(xp);

  return {
    xp,

    level: current.level,

    title: current.title,

    progress:
      getLevelProgress(xp),

    remainingXP:
      getRemainingXP(xp),

    nextLevel:
      next?.level ?? null,

    nextTitle:
      next?.title ?? null,
  };
}

/**
 * Determines whether
 * a level up occurred.
 */
export function hasLeveledUp(
  previousXP: number,
  newXP: number
): boolean {
  return (
    getFounderLevel(previousXP)
      .level <
    getFounderLevel(newXP).level
  );
}

/**
 * Returns a friendly message
 * shown after earning XP.
 */
export function getXPMessage(
  amount: number
) {
  return `+${amount} XP`;
}