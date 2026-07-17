"use server";

import { createClient } from "@/lib/auth/server";

import { calculateLevelNumber } from "@/lib/gamification/calculate-level";

type CoachTask = {
  title: string;
  priority: "high" | "medium" | "low";
};

type AwardXPParams = {
  projectId: string;
  task: CoachTask;
};

function getTaskXP(
  priority: "high" | "medium" | "low"
) {
  switch (priority) {
    case "high":
      return 100;

    case "medium":
      return 60;

    case "low":
      return 30;

    default:
      return 50;
  }
}

export async function awardXP({
  projectId,
  task,
}: AwardXPParams) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated.");
  }

  const earnedXP = getTaskXP(
    task.priority
  );

  const { data: founder } = await supabase
    .from("founder_progress")
    .select("*")
    .eq("user_id", user.id)
    .eq("project_id", projectId)
    .maybeSingle();

  // ----------------------------------
  // First completed task
  // ----------------------------------

  if (!founder) {
    const level =
      calculateLevelNumber(
        earnedXP
      );

    await supabase
      .from("founder_progress")
      .insert({
        user_id: user.id,
        project_id: projectId,
        xp: earnedXP,
        level,
        streak: 1,
        tasks_completed: 1,
        last_completed_at:
          new Date().toISOString(),
      });

    return {
      earnedXP,
      totalXP: earnedXP,
      level,
      leveledUp: level > 1,
    };
  }

  // ----------------------------------
  // Existing founder
  // ----------------------------------

  const totalXP =
    founder.xp + earnedXP;

  const newLevel =
    calculateLevelNumber(
      totalXP
    );

  const leveledUp =
    newLevel > founder.level;

  await supabase
    .from("founder_progress")
    .update({
      xp: totalXP,
      level: newLevel,
      tasks_completed:
        founder.tasks_completed + 1,
      last_completed_at:
        new Date().toISOString(),
      updated_at:
        new Date().toISOString(),
    })
    .eq("id", founder.id);

  return {
    earnedXP,
    totalXP,
    level: newLevel,
    leveledUp,
  };
}