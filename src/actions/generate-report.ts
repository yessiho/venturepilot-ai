"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/auth/server";
import { generateReport } from "@/lib/reports";
import type { AIReportType } from "@/lib/ai/types";

export async function generateReportAction(
  projectId: string,
  reportType: AIReportType
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Load project
  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", projectId)
    .eq("user_id", user.id)
    .single();

  if (!project) {
    throw new Error("Project not found");
  }

  // Generate report
  const report = await generateReport(
    project,
    reportType
  );

  // Save report
  const { data: savedReport, error } =
    await supabase
      .from("reports")
      .insert({
        project_id: project.id,
        user_id: user.id,
        report_type: reportType,
        title: report.title,
        content: report.content,
      })
      .select()
      .single();

  if (error) {
    throw error;
  }

  redirect(
    `/projects/${project.id}/reports/${savedReport.id}`
  );
}