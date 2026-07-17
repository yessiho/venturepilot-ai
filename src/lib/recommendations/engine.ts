import { scoreMarket } from "./market";
import { scoreProblem } from "./problem";
import { scoreSolution } from "./solution";
import { scoreCompetition } from "./competition";
import { scoreInvestor } from "./investor";
import { scoreBusinessModel } from "./business-model";

import type {
  BusinessAnalysis,
  Recommendation,
} from "./types";

export function analyzeBusiness(
  project: any
): BusinessAnalysis {
  const market = scoreMarket(project);

  const problem = scoreProblem(project);

  const solution = scoreSolution(project);

  const competition =
    scoreCompetition(project);

  const investor =
    scoreInvestor(project);

  const businessModel =
    scoreBusinessModel(project);

  const overallScore = Math.round(
    (
      market +
      problem +
      solution +
      competition +
      investor +
      businessModel
    ) / 6
  );

  const recommendations: Recommendation[] =
    [];

  if (problem < 70) {
    recommendations.push({
      id: "problem",

      title: "Clarify the Problem",

      description:
        "Clearly define the customer problem your startup solves and validate it with real users.",

      priority: "high",

      impact: 15,

      category: "problem",

      aiPrompt:
        "Help me clearly define the customer problem my startup solves.",
    });
  }

  if (solution < 70) {
    recommendations.push({
      id: "solution",

      title: "Strengthen the Solution",

      description:
        "Improve your solution and clearly explain why it is better than existing alternatives.",

      priority: "high",

      impact: 15,

      category: "solution",

      aiPrompt:
        "Help me improve and validate my startup solution.",
    });
  }

  if (market < 70) {
    recommendations.push({
      id: "market",

      title: "Expand Market Research",

      description:
        "Research your target customers, market size, and demand to validate the opportunity.",

      priority: "medium",

      impact: 12,

      category: "market",

      aiPrompt:
        "Help me perform market research for my startup idea.",
    });
  }

  if (competition < 70) {
    recommendations.push({
      id: "competition",

      title: "Analyze Competitors",

      description:
        "Identify competitors, compare their strengths, and define your competitive advantage.",

      priority: "medium",

      impact: 10,

      category: "competition",

      aiPrompt:
        "Help me analyze competitors and identify my startup's unique advantage.",
    });
  }

  if (businessModel < 70) {
    recommendations.push({
      id: "business-model",

      title: "Improve Business Model",

      description:
        "Define pricing, revenue streams, customer acquisition, and long-term scalability.",

      priority: "high",

      impact: 18,

      category: "business-model",

      aiPrompt:
        "Help me improve my startup business model and revenue strategy.",
    });
  }

  if (investor < 70) {
    recommendations.push({
      id: "investor",

      title: "Increase Investor Readiness",

      description:
        "Strengthen your traction, metrics, financial projections, and investment narrative.",

      priority: "low",

      impact: 8,

      category: "investor",

      aiPrompt:
        "Help me make my startup more attractive to investors.",
    });
  }

  return {
    overallScore,

    market,

    problem,

    solution,

    competition,

    investor,

    businessModel,

    recommendations,
  };
}