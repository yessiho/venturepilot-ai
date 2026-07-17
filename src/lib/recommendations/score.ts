export function calculateBusinessScore(project: any) {
  let score = 50;

  if (project.description?.length > 120) score += 10;

  if (project.problem?.length > 80) score += 10;

  if (project.solution?.length > 80) score += 10;

  if (project.target_market?.length > 50) score += 10;

  if (project.industry) score += 5;

  if (project.stage !== "Idea") score += 5;

  return Math.min(score, 100);
}