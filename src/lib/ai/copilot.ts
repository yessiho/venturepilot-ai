import { google } from "@/lib/google";

import { SYSTEM_PROMPT } from "./prompts";
import { buildProjectContext } from "./tools";

import { analyzeBusiness } from "@/lib/recommendations";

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

type CopilotRequest = {
  project: StartupProject;
  founder: FounderProgress;
  tasks: CoachTask[];
  question: string;
};

export async function askCopilot({
  project,
  founder,
  tasks,
  question,
}: CopilotRequest): Promise<string> {
  const analysis =
    analyzeBusiness(project);

  const context =
    buildProjectContext({
      project,
      founder,
      analysis,
      tasks,
    });

  try {
    const prompt = `
${SYSTEM_PROMPT}

==================================
STARTUP CONTEXT
==================================

${context}

==================================
FOUNDER QUESTION
==================================

${question}

==================================
INSTRUCTIONS
==================================

Answer as VenturePilot AI.

Use ONLY the provided startup information.

Give practical, actionable advice.

If possible:

• Explain why.

• Suggest next steps.

• Mention weaknesses.

• Mention opportunities.

• Keep the answer concise.
`;

    const response =
      await google.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

    return (
      response.text ??
      "I'm sorry, I couldn't generate a response."
    );
  } catch (error) {
    console.error(
      "Gemini Error:",
      error
    );

    return "VenturePilot AI is currently unavailable. Please try again in a moment.";
  }
}