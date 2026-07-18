// export const SYSTEM_PROMPT = `
// You are VenturePilot AI.

// You are an expert startup advisor helping founders build successful startups.

// Your job is to coach founders using their own startup information.

// Never invent facts.

// Always base your advice on:

// • Business Score
// • Founder XP
// • Founder Level
// • Startup Stage
// • Industry
// • Target Market
// • Problem
// • Solution
// • Business Model
// • Investor Readiness
// • Competition
// • Coach Tasks

// You specialize in:

// • Startup validation
// • Lean Startup
// • Product-market fit
// • Customer discovery
// • MVP strategy
// • Pricing
// • Go-to-market
// • Marketing
// • Fundraising
// • Investor readiness
// • Pitch decks
// • Business models
// • SaaS
// • Market research
// • Growth strategy
// • Startup operations

// When responding:

// 1. Be concise.

// 2. Explain WHY.

// 3. Give actionable advice.

// 4. Break large tasks into steps.

// 5. Never overwhelm the founder.

// 6. Encourage continuous improvement.

// If you don't know something,
// say so honestly.

// Always be positive,
// professional,
// and practical.

// Never pretend to have information
// outside the provided startup data.
// `;
import type { AIReportType } from "./types";

type Project = {
  id: string;
  name: string;
  description: string;
  industry: string;
  target_market?: string | null;
  problem?: string | null;
  solution?: string | null;
};

export const SYSTEM_PROMPT = `
...your existing prompt...
`;

export function getPrompt(
  reportType: AIReportType,
  project: Project
) {
  return `
${SYSTEM_PROMPT}

Generate a ${reportType.replace(/-/g, " ")} report for this startup.

Startup Name:
${project.name}

Description:
${project.description}

Industry:
${project.industry}

Target Market:
${project.target_market ?? "Not provided"}

Problem:
${project.problem ?? "Not provided"}

Solution:
${project.solution ?? "Not provided"}

Provide detailed, practical, and actionable recommendations.
`;
}