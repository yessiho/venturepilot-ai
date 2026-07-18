import type { BusinessAnalysis } from "@/lib/recommendations";

type Project = {
  industry: string;
  target_market?: string | null;
};

export function generateMarketAnalysis(
  project: Project,
  analysis: BusinessAnalysis
) {
  const score = analysis.market;

  let assessment = "";
  let priority = "";

  if (score >= 85) {
    assessment =
      "The startup demonstrates excellent market understanding with a clearly defined opportunity and strong commercial potential.";

    priority =
      "Focus on rapid customer acquisition and market expansion.";
  } else if (score >= 70) {
    assessment =
      "The market opportunity is promising but requires additional customer validation and segmentation.";

    priority =
      "Validate customer demand and refine your ideal customer profile.";
  } else if (score >= 50) {
    assessment =
      "The target market requires deeper research before significant investment or scaling decisions are made.";

    priority =
      "Conduct customer interviews and estimate TAM, SAM, and SOM.";
  } else {
    assessment =
      "The market opportunity is currently unclear and represents one of the startup's highest strategic risks.";

    priority =
      "Define the target audience and validate a real customer need before building additional features.";
  }

  return `
# Market Analysis

**Industry**

${project.industry}

**Target Market**

${project.target_market ?? "Not yet defined"}

**Market Score**

${score}/100

## Assessment

${assessment}

## Strategic Priority

${priority}
`;
}