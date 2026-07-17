/**
 * VenturePilot AI
 * Founder Streak Engine
 */

const DAY_IN_MS = 1000 * 60 * 60 * 24;

/**
 * Returns today's date with the time removed.
 */
function normalizeDate(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

/**
 * Returns the number of whole days
 * between two dates.
 */
function daysBetween(
  first: Date,
  second: Date
) {
  const start = normalizeDate(first).getTime();
  const end = normalizeDate(second).getTime();

  return Math.floor(
    (end - start) / DAY_IN_MS
  );
}

/**
 * Calculates the user's next streak.
 *
 * Rules:
 * - First completion → streak = 1
 * - Same day → streak unchanged
 * - Next day → streak +1
 * - Miss one or more days → reset to 1
 */
export function calculateStreak(
  currentStreak: number,
  lastCompletedAt: Date | string | null,
  today: Date = new Date()
): number {
  if (!lastCompletedAt) {
    return 1;
  }

  const last =
    typeof lastCompletedAt === "string"
      ? new Date(lastCompletedAt)
      : lastCompletedAt;

  const diff = daysBetween(last, today);

  // Completed again today
  if (diff === 0) {
    return currentStreak;
  }

  // Consecutive day
  if (diff === 1) {
    return currentStreak + 1;
  }

  // Missed at least one day
  return 1;
}

/**
 * Returns true if the streak
 * increased today.
 */
export function streakIncreased(
  lastCompletedAt: Date | string | null,
  today: Date = new Date()
): boolean {
  if (!lastCompletedAt) {
    return true;
  }

  const last =
    typeof lastCompletedAt === "string"
      ? new Date(lastCompletedAt)
      : lastCompletedAt;

  return daysBetween(last, today) === 1;
}

/**
 * Returns true if the founder
 * completed a task today.
 */
export function completedToday(
  lastCompletedAt: Date | string | null,
  today: Date = new Date()
): boolean {
  if (!lastCompletedAt) {
    return false;
  }

  const last =
    typeof lastCompletedAt === "string"
      ? new Date(lastCompletedAt)
      : lastCompletedAt;

  return daysBetween(last, today) === 0;
}

/**
 * Returns true if the streak
 * has been broken.
 */
export function streakBroken(
  lastCompletedAt: Date | string | null,
  today: Date = new Date()
): boolean {
  if (!lastCompletedAt) {
    return false;
  }

  const last =
    typeof lastCompletedAt === "string"
      ? new Date(lastCompletedAt)
      : lastCompletedAt;

  return daysBetween(last, today) > 1;
}

/**
 * Friendly streak message
 * for the dashboard.
 */
export function getStreakMessage(
  streak: number
) {
  if (streak >= 30) {
    return "🔥 Legendary consistency!";
  }

  if (streak >= 14) {
    return "🚀 Amazing momentum!";
  }

  if (streak >= 7) {
    return "💪 Great habit building!";
  }

  if (streak >= 3) {
    return "👏 Keep the streak alive!";
  }

  if (streak >= 1) {
    return "🌱 You're building momentum!";
  }

  return "Start your founder streak today!";
}