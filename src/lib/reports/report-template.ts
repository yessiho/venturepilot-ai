import type { ReportSections } from "./sections";

type Project = {
  name: string;
  description?: string | null;
  industry?: string | null;
  stage?: string | null;
  target_market?: string | null;
};

type Founder = {
  name: string;
  level: number;
  title: string;
};

export function buildReportTemplate(
  project: Project,
  founder: Founder,
  sections: ReportSections
) {
  const {
    executiveSummary,
    scoreSummary,
    marketAnalysis,
    swot,
    riskAnalysis,
    roadmap,
    investor,
    prediction,
    founderAnalysis,
    conclusion,
  } = sections;

  return `
# VenturePilot AI

You are a Senior Startup Strategy Consultant.

Your experience combines:

- Y Combinator
- Sequoia Capital
- Andreessen Horowitz
- McKinsey & Company
- Bain & Company

Your responsibility is to produce an investor-grade business report.

## Rules

- NEVER invent facts.
- ONLY use the information below.
- Expand each section professionally.
- Preserve every heading.
- Use clear business language.
- Make recommendations actionable.
- Explain scores instead of repeating them.
- Do not remove any section.
- Use Markdown formatting.
- End with an encouraging but realistic conclusion.

---

# Startup Information

Startup

${project.name}

Industry

${project.industry ?? "Unknown"}

Stage

${project.stage ?? "Idea"}

Target Market

${project.target_market ?? "Not specified"}

Description

${project.description ?? "No description provided."}

---

# Founder

Name

${founder.name}

Level

${founder.level}

Title

${founder.title}

---

${executiveSummary}

---

# Business Health

Overall Score

${scoreSummary.overall}/100

Average Score

${scoreSummary.average}/100

Highest Category

${scoreSummary.highest.category}

Score

${scoreSummary.highest.score}/100

Lowest Category

${scoreSummary.lowest.category}

Score

${scoreSummary.lowest.score}/100

## Category Scores

- Market: ${scoreSummary.scores.market}
- Problem: ${scoreSummary.scores.problem}
- Solution: ${scoreSummary.scores.solution}
- Competition: ${scoreSummary.scores.competition}
- Business Model: ${scoreSummary.scores.businessModel}
- Investor Readiness: ${scoreSummary.scores.investor}

---

${marketAnalysis}

---

# SWOT Analysis

## Strengths

${swot.strengths.map((x) => `- ${x}`).join("\n")}

## Weaknesses

${swot.weaknesses.map((x) => `- ${x}`).join("\n")}

## Opportunities

${swot.opportunities.map((x) => `- ${x}`).join("\n")}

## Threats

${swot.threats.map((x) => `- ${x}`).join("\n")}

---

${riskAnalysis}

---

# Investor Readiness

Current Score

${investor.score}/100

Status

${investor.status}

## Strengths

${investor.strengths
  .map((x) => `- ${x}`)
  .join("\n")}

## Weaknesses

${investor.weaknesses
  .map((x) => `- ${x}`)
  .join("\n")}

## Recommended Next Steps

${investor.nextSteps
  .map((x) => `- ${x}`)
  .join("\n")}

---

# 30-Day Growth Roadmap

${roadmap.weeks
  .map(
    (week) => `
## ${week.title}

Goal

${week.goal}

Tasks

${week.tasks
  .map((task) => `- ${task}`)
  .join("\n")}
`
  )
  .join("\n")}

---

# Growth Prediction

Current Score

${prediction.currentScore}/100

Predicted Score

${prediction.predictedScore}/100

Expected Improvement

+${prediction.improvement}

Confidence

${prediction.confidence}%

Summary

${prediction.summary}

---

${founderAnalysis}

---

${conclusion}

---

# Final Instructions

Rewrite this report into a polished consulting document.

Requirements:

- Keep every section.
- Expand each section professionally.
- Explain WHY each recommendation matters.
- Make the report sound like it was written by a startup strategy consultant.
- Use concise but insightful language.
- Do not repeat the same ideas.
- Do not fabricate missing information.
- Return ONLY the final report in Markdown.
`;
}