import { google } from "@/lib/google";

import { buildReportTemplate } from "./report-template";
import { generateReportSections } from "./sections";

import type {
  BusinessAnalysis,
} from "@/lib/recommendations";

import type { AIReportType } from "@/lib/ai/types";

type CoachTask = {
  title: string;
  description?: string | null;
  priority?: string | null;
  completed: boolean;
};

type Founder = {
  name: string;
  level: number;
  title: string;
};

type Project = {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage?: string | null;
  target_market?: string | null;
};

const MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.5-flash",
] as const;

export async function generateReport({
  project,
  founder,
  analysis,
  coachTasks,
  reportType,
}: {
  project: Project;

  founder: Founder;

  analysis: BusinessAnalysis;

  coachTasks: CoachTask[];

  reportType: AIReportType;
}) {
  const sections =
    generateReportSections({
      project,
      founder,
      analysis,
      recommendations:
        analysis.recommendations,
      coachTasks,
    });

  const prompt =
    buildReportTemplate(
      project,
      founder,
      sections
    );

  let lastError: unknown;

  for (const model of MODELS) {
    try {
      console.log(
        `Generating ${reportType} with ${model}...`
      );

      const response =
        await google.models.generateContent({
          model,
          contents: prompt,
        });

      return {
        title: reportType
          .replaceAll("-", " ")
          .replace(
            /\b\w/g,
            (c) => c.toUpperCase()
          ),

        content:
          response.text?.trim() ||
          "Unable to generate report.",
      };
    } catch (error) {
      console.error(
        `Failed using ${model}:`,
        error
      );

      lastError = error;
    }
  }

  throw (
    lastError ??
    new Error(
      "Unable to generate report."
    )
  );
}