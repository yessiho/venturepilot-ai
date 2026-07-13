import { AIReportType } from "./types";

export function getPrompt(
  reportType: AIReportType,
  project: any
) {
  const context = `
Project Name: ${project.name}

Description:
${project.description}

Industry:
${project.industry}

Problem:
${project.problem ?? "Not provided"}

Solution:
${project.solution ?? "Not provided"}

Target Market:
${project.target_market ?? "Not provided"}
`;

  switch (reportType) {
    case "business-analysis":
      return `
You are an experienced startup consultant.

Using the startup information below, produce a professional Business Analysis report.

${context}

Include:

# Executive Summary

# Business Overview

# Value Proposition

# Market Opportunity

# Risks

# Recommendations

# Next Steps
`;

    case "swot":
      return `
Create a detailed SWOT Analysis.

${context}

Return the report in Markdown using:

# Strengths

# Weaknesses

# Opportunities

# Threats

# Recommendations
`;

    case "lean-canvas":
      return `
Generate a Lean Canvas for this startup.

${context}

Include:

# Problem

# Customer Segments

# Unique Value Proposition

# Solution

# Channels

# Revenue Streams

# Cost Structure

# Key Metrics

# Unfair Advantage
`;

    case "market-research":
      return `
Generate a Market Research report.

${context}

Include:

# Industry Overview

# Market Size

# Target Audience

# Trends

# Opportunities

# Risks
`;

    case "competitor-analysis":
      return `
Generate a Competitor Analysis.

${context}

Include:

# Direct Competitors

# Indirect Competitors

# Competitive Advantages

# Weaknesses

# Positioning

# Recommendations
`;

    case "investor-readiness":
      return `
Evaluate this startup for investors.

${context}

Include:

# Investment Summary

# Strengths

# Weaknesses

# Risks

# Funding Readiness Score (1-10)

# Recommendations
`;

    default:
      throw new Error("Unknown report type");
  }
}