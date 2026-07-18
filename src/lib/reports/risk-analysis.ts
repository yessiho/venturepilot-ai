import type { BusinessAnalysis } from "@/lib/recommendations";

export function generateRiskAnalysis(
  analysis: BusinessAnalysis
) {
  const risks: {
    title: string;
    level: "High" | "Medium" | "Low";
    description: string;
  }[] = [];

  if (analysis.market < 70) {
    risks.push({
      title: "Market Validation Risk",
      level: "High",
      description:
        "The target market has not been sufficiently validated. Conduct customer interviews and verify market demand before scaling.",
    });
  }

  if (analysis.problem < 70) {
    risks.push({
      title: "Problem-Solution Fit Risk",
      level: "High",
      description:
        "The customer problem is not yet clearly defined or validated. A weak problem statement reduces product adoption.",
    });
  }

  if (analysis.solution < 70) {
    risks.push({
      title: "Product Differentiation Risk",
      level: "Medium",
      description:
        "The proposed solution requires stronger differentiation from existing alternatives in the market.",
    });
  }

  if (analysis.competition < 70) {
    risks.push({
      title: "Competitive Risk",
      level: "Medium",
      description:
        "Competitor analysis is limited. The startup should identify key competitors and communicate its competitive advantage.",
    });
  }

  if (analysis.businessModel < 70) {
    risks.push({
      title: "Revenue Model Risk",
      level: "High",
      description:
        "The business model requires additional refinement to ensure long-term profitability and scalability.",
    });
  }

  if (analysis.investor < 70) {
    risks.push({
      title: "Investment Readiness Risk",
      level: "Low",
      description:
        "Investor readiness can be improved by strengthening traction, financial metrics, and growth evidence.",
    });
  }

  if (risks.length === 0) {
    return `
# Risk Analysis

No significant strategic risks were identified based on the current business assessment.

The startup demonstrates balanced performance across all evaluation areas. The primary focus should be execution, customer growth, and continuous improvement.
`;
  }

  const markdown = risks
    .map(
      (risk, index) => `
## ${index + 1}. ${risk.title}

**Risk Level:** ${risk.level}

${risk.description}
`
    )
    .join("\n");

  return `
# Risk Analysis

The following strategic risks were identified during the business assessment.

${markdown}
`;
}