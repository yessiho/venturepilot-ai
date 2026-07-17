import {
  getFounderLevel,
  getLevelProgress,
  getNextLevel,
  getRemainingXP,
} from "./levels";

export type FounderLevelResult = {
  level: number;
  title: string;

  progress: number;

  remainingXP: number;

  nextLevel: number | null;

  nextTitle: string | null;
};

/**
 * Returns only the numeric level.
 * Used when awarding XP.
 */
export function calculateLevelNumber(
  xp: number
): number {
  return getFounderLevel(xp).level;
}

/**
 * Returns complete level information.
 * Used by the UI.
 */
export function calculateLevel(
  xp: number
): FounderLevelResult {
  const current =
    getFounderLevel(xp);

  const next =
    getNextLevel(xp);

  return {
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