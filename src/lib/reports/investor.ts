import type { BusinessAnalysis } from "@/lib/recommendations";

export interface InvestorReadiness {
  score: number;

  status:
    | "Excellent"
    | "Good"
    | "Fair"
    | "Needs Improvement";

  strengths: string[];

  weaknesses: string[];

  nextSteps: string[];
}

export function generateInvestorReadiness(
  analysis: BusinessAnalysis
): InvestorReadiness {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const nextSteps: string[] = [];

  // -----------------------------
  // Determine readiness level
  // -----------------------------

  let status: InvestorReadiness["status"];

  if (analysis.investor >= 85) {
    status = "Excellent";
  } else if (analysis.investor >= 70) {
    status = "Good";
  } else if (analysis.investor >= 50) {
    status = "Fair";
  } else {
    status = "Needs Improvement";
  }

  // -----------------------------
  // Strengths
  // -----------------------------

  if (analysis.market >= 75) {
    strengths.push(
      "Strong understanding of the target market."
    );
  }

  if (analysis.problem >= 75) {
    strengths.push(
      "Customer problem is clearly identified."
    );
  }

  if (analysis.solution >= 75) {
    strengths.push(
      "Solution demonstrates clear value."
    );
  }

  if (analysis.businessModel >= 75) {
    strengths.push(
      "Business model appears sustainable."
    );
  }

  if (analysis.investor >= 75) {
    strengths.push(
      "Startup shows promising investment potential."
    );
  }

  // -----------------------------
  // Weaknesses
  // -----------------------------

  if (analysis.market < 70) {
    weaknesses.push(
      "Market validation is still limited."
    );
  }

  if (analysis.solution < 70) {
    weaknesses.push(
      "Solution needs stronger differentiation."
    );
  }

  if (analysis.businessModel < 70) {
    weaknesses.push(
      "Revenue model requires refinement."
    );
  }

  if (analysis.competition < 70) {
    weaknesses.push(
      "Competitive advantage is unclear."
    );
  }

  if (analysis.investor < 70) {
    weaknesses.push(
      "Investment readiness is below expectations."
    );
  }

  // -----------------------------
  // Recommended Next Steps
  // -----------------------------

  nextSteps.push(
    "Validate your startup with real customer interviews."
  );

  nextSteps.push(
    "Track measurable business metrics."
  );

  nextSteps.push(
    "Build a compelling investor pitch deck."
  );

  if (analysis.businessModel < 70) {
    nextSteps.push(
      "Strengthen your pricing and revenue strategy."
    );
  }

  if (analysis.market < 70) {
    nextSteps.push(
      "Expand market research and estimate market size."
    );
  }

  if (analysis.competition < 70) {
    nextSteps.push(
      "Document your competitive advantage."
    );
  }

  if (analysis.investor < 70) {
    nextSteps.push(
      "Increase traction before fundraising."
    );
  }

  return {
    score: analysis.investor,
    status,
    strengths,
    weaknesses,
    nextSteps,
  };
}