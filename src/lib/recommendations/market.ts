export function scoreMarket(project: any) {
  let score = 30;

  if (project.target_market?.length > 40)
    score += 20;

  if (project.target_market?.length > 100)
    score += 20;

  if (
    project.target_market
      ?.toLowerCase()
      .includes("startup")
  )
    score += 10;

  if (
    project.target_market
      ?.toLowerCase()
      .includes("business")
  )
    score += 20;

  return Math.min(score, 100);
}