/**
 * VenturePilot AI
 * Founder Level Engine
 */

export type FounderLevel = {
  level: number;
  requiredXP: number;
  title: string;
};

export const LEVELS: FounderLevel[] = [
  {
    level: 1,
    requiredXP: 0,
    title: "Idea Explorer",
  },
  {
    level: 2,
    requiredXP: 100,
    title: "Problem Solver",
  },
  {
    level: 3,
    requiredXP: 250,
    title: "Startup Builder",
  },
  {
    level: 4,
    requiredXP: 450,
    title: "Growth Hacker",
  },
  {
    level: 5,
    requiredXP: 700,
    title: "Investor Ready",
  },
  {
    level: 6,
    requiredXP: 1000,
    title: "Visionary Founder",
  },
  {
    level: 7,
    requiredXP: 1400,
    title: "Startup Leader",
  },
  {
    level: 8,
    requiredXP: 1850,
    title: "Scale Master",
  },
  {
    level: 9,
    requiredXP: 2350,
    title: "Unicorn Builder",
  },
  {
    level: 10,
    requiredXP: 3000,
    title: "Legendary Founder",
  },
];

/**
 * Returns current founder level
 */
export function getFounderLevel(
  xp: number
): FounderLevel {
  let current = LEVELS[0];

  for (const level of LEVELS) {
    if (xp >= level.requiredXP) {
      current = level;
    } else {
      break;
    }
  }

  return current;
}

/**
 * Returns next level
 */
export function getNextLevel(
  xp: number
): FounderLevel | null {
  const current = getFounderLevel(xp);

  return (
    LEVELS.find(
      (level) =>
        level.level === current.level + 1
    ) ?? null
  );
}

/**
 * XP earned inside current level
 */
export function getCurrentLevelXP(
  xp: number
): number {
  const current = getFounderLevel(xp);

  return xp - current.requiredXP;
}

/**
 * XP required to finish current level
 */
export function getXPForNextLevel(
  xp: number
): number {
  const next = getNextLevel(xp);

  if (!next) {
    return 0;
  }

  return next.requiredXP;
}

/**
 * XP remaining until next level
 */
export function getRemainingXP(
  xp: number
): number {
  const next = getNextLevel(xp);

  if (!next) {
    return 0;
  }

  return Math.max(
    next.requiredXP - xp,
    0
  );
}

/**
 * Progress percentage
 */
export function getLevelProgress(
  xp: number
): number {
  const current =
    getFounderLevel(xp);

  const next =
    getNextLevel(xp);

  if (!next) {
    return 100;
  }

  const span =
    next.requiredXP -
    current.requiredXP;

  const earned =
    xp - current.requiredXP;

  return Math.min(
    Math.round((earned / span) * 100),
    100
  );
}