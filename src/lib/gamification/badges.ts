export type FounderBadge = {
  id: string;
  title: string;
  description: string;
  icon: string;

  xpReward: number;

  requiredTasks: number;

  color: string;
};

export const BADGES: FounderBadge[] = [
  {
    id: "first_step",
    title: "First Step",
    description:
      "Complete your first startup task.",
    icon: "🚀",
    xpReward: 25,
    requiredTasks: 1,
    color: "bg-blue-500",
  },

  {
    id: "customer_discovery",
    title: "Customer Discovery",
    description:
      "Complete 3 startup validation tasks.",
    icon: "👥",
    xpReward: 50,
    requiredTasks: 3,
    color: "bg-cyan-500",
  },

  {
    id: "mvp_builder",
    title: "MVP Builder",
    description:
      "Complete 5 startup tasks.",
    icon: "🛠️",
    xpReward: 75,
    requiredTasks: 5,
    color: "bg-yellow-500",
  },

  {
    id: "problem_solver",
    title: "Problem Solver",
    description:
      "Complete 8 startup tasks.",
    icon: "💡",
    xpReward: 100,
    requiredTasks: 8,
    color: "bg-orange-500",
  },

  {
    id: "investor_ready",
    title: "Investor Ready",
    description:
      "Complete 10 startup tasks.",
    icon: "💰",
    xpReward: 150,
    requiredTasks: 10,
    color: "bg-green-600",
  },

  {
    id: "startup_hero",
    title: "Startup Hero",
    description:
      "Complete every coach recommendation.",
    icon: "🏆",
    xpReward: 250,
    requiredTasks: 12,
    color: "bg-purple-600",
  },

  {
    id: "unicorn_founder",
    title: "Unicorn Founder",
    description:
      "Reach Founder Level 10.",
    icon: "🦄",
    xpReward: 500,
    requiredTasks: 999,
    color: "bg-pink-600",
  },
];

/**
 * Returns unlocked badges.
 */
export function getUnlockedBadges(
  completedTasks: number
): FounderBadge[] {
  return BADGES.filter(
    (badge) =>
      completedTasks >=
      badge.requiredTasks
  );
}

/**
 * Returns badges that
 * haven't been unlocked yet.
 */
export function getLockedBadges(
  completedTasks: number
): FounderBadge[] {
  return BADGES.filter(
    (badge) =>
      completedTasks <
      badge.requiredTasks
  );
}

/**
 * Returns the next badge
 * the founder is working toward.
 */
export function getNextBadge(
  completedTasks: number
): FounderBadge | null {
  return (
    BADGES.find(
      (badge) =>
        completedTasks <
        badge.requiredTasks
    ) ?? null
  );
}

/**
 * Returns completion percentage
 * toward the next badge.
 */
export function getBadgeProgress(
  completedTasks: number
): number {
  const next =
    getNextBadge(completedTasks);

  if (!next) {
    return 100;
  }

  return Math.min(
    Math.round(
      (completedTasks /
        next.requiredTasks) *
        100
    ),
    100
  );
}

/**
 * Check if a specific badge
 * has been unlocked.
 */
export function hasBadge(
  badgeId: string,
  completedTasks: number
): boolean {
  const badge = BADGES.find(
    (b) => b.id === badgeId
  );

  if (!badge) {
    return false;
  }

  return (
    completedTasks >=
    badge.requiredTasks
  );
}