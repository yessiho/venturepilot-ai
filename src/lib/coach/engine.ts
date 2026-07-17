import type {
  CoachRecommendation,
} from "./types";

export function generateCoach(
  analysis: any
): CoachRecommendation[] {
  const items: CoachRecommendation[] = [];

  if (analysis.market < 70) {
    items.push({
      id: "market",

      title: "Improve Market Validation",

      priority: "medium",

      score: analysis.market,

      impact: 12,

      why:
        "Your target market needs stronger validation and better customer segmentation.",

      actions: [
        "Interview 20 potential customers.",
        "Define your ideal customer profile.",
        "Estimate your total addressable market.",
      ],
    });
  }

  if (analysis.problem < 70) {
    items.push({
      id: "problem",

      title: "Validate Customer Problem",

      priority: "high",

      score: analysis.problem,

      impact: 15,

      why:
        "Your problem statement isn't convincing enough for investors.",

      actions: [
        "Collect customer pain points.",
        "Use surveys to validate demand.",
        "Document real customer evidence.",
      ],
    });
  }

  if (analysis.solution < 70) {
    items.push({
      id: "solution",

      title: "Strengthen Solution",

      priority: "high",

      score: analysis.solution,

      impact: 15,

      why:
        "Your solution needs clearer differentiation.",

      actions: [
        "Highlight your unique value proposition.",
        "Build an MVP.",
        "Demonstrate measurable benefits.",
      ],
    });
  }

  if (analysis.competition < 70) {
    items.push({
      id: "competition",

      title: "Research Competitors",

      priority: "high",

      score: analysis.competition,

      impact: 15,

      why:
        "Investors expect a detailed understanding of competitors.",

      actions: [
        "Identify 5 direct competitors.",
        "Compare pricing strategies.",
        "Document competitive advantages.",
      ],
    });
  }

  if (analysis.businessModel < 70) {
    items.push({
      id: "business-model",

      title: "Improve Business Model",

      priority: "medium",

      score: analysis.businessModel,

      impact: 10,

      why:
        "Your revenue model requires more detail.",

      actions: [
        "Define pricing.",
        "Estimate customer acquisition cost.",
        "Estimate lifetime value.",
      ],
    });
  }

  if (analysis.investor < 70) {
    items.push({
      id: "investor",

      title: "Increase Investor Readiness",

      priority: "medium",

      score: analysis.investor,

      impact: 10,

      why:
        "Investors need stronger evidence before funding.",

      actions: [
        "Prepare a pitch deck.",
        "Develop financial projections.",
        "Define funding requirements.",
      ],
    });
  }

  return items.sort((a, b) => b.impact - a.impact);
}