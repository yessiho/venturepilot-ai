import type { BusinessAnalysis } from "@/lib/recommendations";

type Project = {
  name: string;
  description: string;
  industry: string;
  stage?: string | null;
};

type Founder = {
  name: string;
  level: number;
  title: string;
};

export function generateExecutiveSummary(
  project: Project,
  founder: Founder,
  analysis: BusinessAnalysis
) {
  const strengths: string[] = [];

  if (analysis.market >= 80)
    strengths.push("strong market opportunity");

  if (analysis.problem >= 80)
    strengths.push("well-defined customer problem");

  if (analysis.solution >= 80)
    strengths.push("compelling solution");

  if (analysis.competition >= 80)
    strengths.push("clear competitive positioning");

  if (analysis.businessModel >= 80)
    strengths.push("sustainable business model");

  if (analysis.investor >= 80)
    strengths.push("high investor readiness");

  const summary =
    strengths.length > 0
      ? strengths.join(", ")
      : "early-stage business foundations";

  return `
# Executive Summary

**${project.name}** is a ${project.stage ?? "startup"} operating in the **${project.industry}** industry.

The venture is led by **${founder.name}**, currently a **${founder.title} (Level ${founder.level})**, and has achieved an overall business health score of **${analysis.overallScore}/100**.

The business demonstrates ${summary}. While there are promising opportunities for growth, continued focus on market validation, execution, and customer acquisition will strengthen long-term sustainability.

This report evaluates the startup's overall health, identifies key risks and opportunities, and provides practical recommendations to improve business performance and investor readiness.
`;
}