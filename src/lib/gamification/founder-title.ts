export function getFounderTitle(
  level: number
): string {
  if (level >= 10) {
    return "Unicorn Founder";
  }

  if (level >= 8) {
    return "Scale Master";
  }

  if (level >= 6) {
    return "Growth Leader";
  }

  if (level >= 4) {
    return "Startup Builder";
  }

  if (level >= 2) {
    return "Visionary Founder";
  }

  return "Idea Explorer";
}