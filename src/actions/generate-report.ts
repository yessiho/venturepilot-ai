"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/auth/server";

import { analyzeBusiness } from "@/lib/recommendations";
import { generateReport } from "@/lib/reports";

import { getFounderTitle } from "@/lib/gamification/founder-title";

import type { AIReportType } from "@/lib/ai/types";

export async function generateReportAction(
  projectId: string,
  reportType: AIReportType
) {
  const supabase =
    await createClient();

  const {
    data: { user },
  } =
    await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Unauthorized"
    );
  }

  // ----------------------------------
  // Load Project
  // ----------------------------------

  const { data: project } =
    await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .eq("user_id", user.id)
      .single();

  if (!project) {
    throw new Error(
      "Project not found."
    );
  }

  // ----------------------------------
  // Analyze Business
  // ----------------------------------

  const analysis =
    analyzeBusiness(project);

  // ----------------------------------
  // Load Coach Tasks
  // ----------------------------------

  const {
    data: coachTasks,
  } =
    await supabase
      .from("coach_tasks")
      .select("*")
      .eq(
        "project_id",
        project.id
      )
      .order("created_at", {
        ascending: true,
      });

  // ----------------------------------
  // Load Founder Progress
  // ----------------------------------

  let {
    data: founder,
  } =
    await supabase
      .from(
        "founder_progress"
      )
      .select("*")
      .eq(
        "project_id",
        project.id
      )
      .maybeSingle();

  if (!founder) {
    const { data } =
      await supabase
        .from(
          "founder_progress"
        )
        .insert({
          user_id: user.id,
          project_id:
            project.id,
          xp: 0,
          level: 1,
          streak: 0,
          tasks_completed: 0,
        })
        .select()
        .single();

    founder = data;
  }

  if (!founder) {
    throw new Error(
      "Unable to create founder progress."
    );
  }

  // ----------------------------------
  // Generate AI Report
  // ----------------------------------

  const report =
    await generateReport({
      project,
      founder: {
        name:
          user.user_metadata
            ?.full_name ??
          user.email ??
          "Founder",

        level:
          founder.level,

        title:
          getFounderTitle(
            founder.level
          ),
      },

      analysis,

      coachTasks:
        coachTasks ?? [],

      reportType,
    });

  // ----------------------------------
  // Save Report
  // ----------------------------------

  const {
    data: savedReport,
    error,
  } =
    await supabase
      .from("reports")
      .insert({
        project_id:
          project.id,

        user_id: user.id,

        report_type:
          reportType,

        title:
          report.title,

        content:
          report.content,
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