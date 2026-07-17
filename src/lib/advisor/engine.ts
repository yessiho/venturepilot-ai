import type { NextAction } from "./types";

type Analysis = {
  market: number;
  problem: number;
  solution: number;
  competition: number;
  businessModel: number;
  investor: number;
};

type CoachTask = {
  id?: string;
  title: string;
  description: string;
  category: string;
  priority: "high" | "medium" | "low";
  impact: number;
  estimatedScore: number;
  completed: boolean;
};

export function generateNextAction(
  analysis: Analysis,
  tasks: CoachTask[]
): NextAction | null {
  const pending = tasks.filter(
    (task) => !task.completed
  );

  if (!pending.length) {
    return null;
  }

  let weakest = "market";
  let score = analysis.market;

  const areas = [
    ["problem", analysis.problem],
    ["solution", analysis.solution],
    ["competition", analysis.competition],
    ["businessModel", analysis.businessModel],
    ["investor", analysis.investor],
  ] as const;

  for (const [area, value] of areas) {
    if (value < score) {
      weakest = area;
      score = value;
    }
  }

  const mapping: Record<string, string> = {
    market: "Market",
    problem: "Problem",
    solution: "Solution",
    competition: "Competition",
    businessModel: "Business Model",
    investor: "Investor",
  };

  const category =
    mapping[weakest];

  const best =
    pending
      .filter(
        (task) =>
          task.category === category
      )
      .sort(
        (a, b) =>
          b.impact - a.impact
      )[0] ?? pending[0];

  return {
    ...best,

    reason: `Your ${category.toLowerCase()} score is currently the weakest. Completing this task should produce the largest improvement to your startup health.`,
  };
}