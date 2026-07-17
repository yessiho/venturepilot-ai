export function scoreSolution(project: any) {
  let score = 30;

  if (project.solution?.length > 30)
    score += 20;

  if (project.solution?.length > 80)
    score += 20;

  if (
    project.solution
      ?.toLowerCase()
      .includes("ai")
  )
    score += 10;

  if (
    project.solution
      ?.toLowerCase()
      .includes("platform")
  )
    score += 10;

  if (
    project.solution
      ?.toLowerCase()
      .includes("automation")
  )
    score += 10;

  return Math.min(score, 100);
}