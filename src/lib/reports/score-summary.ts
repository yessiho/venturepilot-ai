import type { BusinessAnalysis } from "@/lib/recommendations";

export interface ScoreSummary {
  overall: number;

  average: number;

  highest: {
    category: string;
    score: number;
  };

  lowest: {
    category: string;
    score: number;
  };

  scores: {
    market: number;
    problem: number;
    solution: number;
    competition: number;
    businessModel: number;
    investor: number;
  };
}

export function generateScoreSummary(
  analysis: BusinessAnalysis
): ScoreSummary {
  const scores = {
    market: analysis.market,
    problem: analysis.problem,
    solution: analysis.solution,
    competition: analysis.competition,
    businessModel:
      analysis.businessModel,
    investor: analysis.investor,
  };

  const entries = Object.entries(
    scores
  );

  const highest = entries.reduce(
    (best, current) =>
      current[1] > best[1]
        ? current
        : best
  );

  const lowest = entries.reduce(
    (worst, current) =>
      current[1] < worst[1]
        ? current
        : worst
  );

  return {
    overall:
      analysis.overallScore,

    average: Math.round(
      entries.reduce(
        (sum, [, value]) =>
          sum + value,
        0
      ) / entries.length
    ),

    highest: {
      category:
        highest[0],
      score: highest[1],
    },

    lowest: {
      category:
        lowest[0],
      score: lowest[1],
    },

    scores,
  };
}