export function scoreInvestor(project: any) {
  let score = 20;

  if (project.problem)
    score += 15;

  if (project.solution)
    score += 15;

  if (project.target_market)
    score += 15;

  if (project.description)
    score += 15;

  if (project.stage !== "Idea")
    score += 20;

  return Math.min(score, 100);
}