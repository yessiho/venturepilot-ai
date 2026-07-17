export function scoreBusinessModel(project: any) {
  let score = 30;

  if (project.description?.length > 80)
    score += 20;

  if (project.target_market?.length > 40)
    score += 15;

  if (project.solution?.length > 80)
    score += 20;

  if (project.problem?.length > 80)
    score += 15;

  return Math.min(score, 100);
}