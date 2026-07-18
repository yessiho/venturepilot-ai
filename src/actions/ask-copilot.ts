"use server";

import { createClient } from "@/lib/auth/server";

import { askCopilot } from "@/lib/ai";

export async function askCopilotAction(
  projectId: string,
  question: string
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

  // -----------------------------
  // Project
  // -----------------------------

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

  // -----------------------------
  // Founder Progress
  // -----------------------------

  const {
    data: founder,
  } = await supabase
    .from("founder_progress")
    .select("*")
    .eq(
      "project_id",
      projectId
    )
    .maybeSingle();

  // -----------------------------
  // Coach Tasks
  // -----------------------------

  const { data: tasks } =
    await supabase
      .from("coach_tasks")
      .select("*")
      .eq(
        "project_id",
        projectId
      )
      .order("created_at", {
        ascending: true,
      });

  // -----------------------------
  // Ask AI
  // -----------------------------

  const answer =
    await askCopilot({
      project,
      founder: {
        level:
          founder?.level ?? 1,
        xp: founder?.xp ?? 0,
        streak:
          founder?.streak ??
          0,
      },
      tasks: tasks ?? [],
      question,
    });

  return answer;
}