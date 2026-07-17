export function scoreProblem(project: any) {
  let score = 30;

  if (project.problem?.length > 50)
    score += 20;

  if (project.problem?.length > 120)
    score += 20;

  if (
    project.problem
      ?.toLowerCase()
      .includes("customer")
  )
    score += 15;

  if (
    project.problem
      ?.toLowerCase()
      .includes("business")
  )
    score += 15;

  return Math.min(score, 100);
}