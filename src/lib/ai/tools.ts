import type { BusinessAnalysis } from "@/lib/recommendations";

type FounderProgress = {
  level: number;
  xp: number;
  streak: number;
};

type CoachTask = {
  title: string;
  description?: string | null;
  priority?: string | null;
  completed: boolean;
};

type StartupProject = {
  name: string;
  description?: string | null;
  industry?: string | null;
  stage?: string | null;
  target_market?: string | null;
  problem?: string | null;
  solution?: string | null;
  business_model?: string | null;
};

type BuildContextOptions = {
  project: StartupProject;
  founder: FounderProgress;
  analysis: BusinessAnalysis;
  tasks: CoachTask[];
};

export function buildProjectContext({
  project,
  founder,
  analysis,
  tasks,
}: BuildContextOptions): string {
  const pendingTasks = tasks
    .filter((task) => !task.completed)
    .slice(0, 10)
    .map(
      (task, index) =>
        `${index + 1}. ${task.title}${
          task.priority
            ? ` (${task.priority} priority)`
            : ""
        }`
    )
    .join("\n");

  const recommendations =
    analysis.recommendations.length > 0
      ? analysis.recommendations
          .map(
            (item, index) =>
              `${index + 1}. ${item.title}: ${item.description}`
          )
          .join("\n")
      : "None";

  return `
=========================
PROJECT
=========================
Name: ${project.name}

Description:
${project.description ?? "Not provided"}

Industry:
${project.industry ?? "Not provided"}

Stage:
${project.stage ?? "Not provided"}

Target Market:
${project.target_market ?? "Not provided"}

Problem:
${project.problem ?? "Not provided"}

Solution:
${project.solution ?? "Not provided"}

Business Model:
${project.business_model ?? "Not provided"}

=========================
FOUNDER
=========================

Level: ${founder.level}
XP: ${founder.xp}
Streak: ${founder.streak}

=========================
BUSINESS ANALYSIS
=========================

Overall Score: ${analysis.overallScore}

Market: ${analysis.market}

Problem: ${analysis.problem}

Solution: ${analysis.solution}

Competition: ${analysis.competition}

Business Model: ${analysis.businessModel}

Investor Readiness: ${analysis.investor}

=========================
RECOMMENDATIONS
=========================

${recommendations}

=========================
PENDING COACH TASKS
=========================

${pendingTasks || "No pending tasks."}
`;
}