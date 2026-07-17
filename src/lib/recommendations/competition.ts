export function scoreCompetition(project: any) {
  let score = 60;

  if (project.industry)
    score += 20;

  if (
    project.description?.length > 100
  )
    score += 20;

  return Math.min(score, 100);
}