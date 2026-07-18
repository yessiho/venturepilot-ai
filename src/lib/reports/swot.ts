import type {
  BusinessAnalysis,
  Recommendation,
} from "@/lib/recommendations";

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export function generateSWOT(
  analysis: BusinessAnalysis
): SWOTAnalysis {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const opportunities: string[] = [];
  const threats: string[] = [];

  // -----------------------------
  // Strengths
  // -----------------------------

  if (analysis.market >= 80) {
    strengths.push(
      "Strong understanding of the target market."
    );
  }

  if (analysis.problem >= 80) {
    strengths.push(
      "The startup solves a clearly defined customer problem."
    );
  }

  if (analysis.solution >= 80) {
    strengths.push(
      "The proposed solution provides strong customer value."
    );
  }

  if (analysis.businessModel >= 80) {
    strengths.push(
      "Business model shows good revenue potential."
    );
  }

  if (analysis.investor >= 80) {
    strengths.push(
      "Investor readiness is above average."
    );
  }

  // -----------------------------
  // Weaknesses
  // -----------------------------

  if (analysis.market < 70) {
    weaknesses.push(
      "Target market research needs improvement."
    );
  }

  if (analysis.problem < 70) {
    weaknesses.push(
      "Customer problem needs stronger validation."
    );
  }

  if (analysis.solution < 70) {
    weaknesses.push(
      "Solution differentiation is not yet compelling."
    );
  }

  if (analysis.competition < 70) {
    weaknesses.push(
      "Competitive positioning is unclear."
    );
  }

  if (analysis.businessModel < 70) {
    weaknesses.push(
      "Revenue model requires refinement."
    );
  }

  if (analysis.investor < 70) {
    weaknesses.push(
      "Startup is not yet investment ready."
    );
  }

  // -----------------------------
  // Opportunities
  // -----------------------------

  opportunities.push(
    "Validate assumptions through customer interviews."
  );

  opportunities.push(
    "Improve product-market fit using founder feedback."
  );

  opportunities.push(
    "Complete AI Coach tasks to increase business score."
  );

  if (analysis.market >= 70) {
    opportunities.push(
      "Expand into adjacent customer segments."
    );
  }

  if (analysis.businessModel >= 70) {
    opportunities.push(
      "Introduce additional revenue streams."
    );
  }

  // -----------------------------
  // Threats
  // -----------------------------

  if (analysis.competition < 70) {
    threats.push(
      "Established competitors may capture market share."
    );
  }

  if (analysis.investor < 70) {
    threats.push(
      "Limited investor readiness could delay fundraising."
    );
  }

  if (analysis.problem < 70) {
    threats.push(
      "Weak customer validation increases product risk."
    );
  }

  if (analysis.solution < 70) {
    threats.push(
      "Poor differentiation may reduce adoption."
    );
  }

  if (threats.length === 0) {
    threats.push(
      "Continue monitoring market and customer needs."
    );
  }

  return {
    strengths,
    weaknesses,
    opportunities,
    threats,
  };
}