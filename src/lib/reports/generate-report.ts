import { openai } from "@/lib/ai/openai";
import { getPrompt } from "@/lib/ai";
import type { AIReportType } from "@/lib/ai/types";

type Project = {
  id: string;
  name: string;
  description: string;
  industry: string;
  target_market?: string | null;
  problem?: string | null;
  solution?: string | null;
};

export async function generateReport(
  project: Project,
  reportType: AIReportType
) {
  const prompt = getPrompt(reportType, project);

  console.log("========== PROMPT ==========");
  console.log(prompt);
  console.log("============================");

  

  const response = await openai.responses.create({
    model: "gpt-5",
    input: prompt,
  });

  const content =
    response.output_text ??
    "Unable to generate report.";

  return {
    title: reportType
      .replaceAll("-", " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    content,
  };
}