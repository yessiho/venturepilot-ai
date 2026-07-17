"use server";

import { createClient } from "@/lib/auth/server";

import { calculateStreak } from "@/lib/gamification/streak";

type Params = {
  userId: string;
  projectId: string;
};

export async function updateFounderXP({
  userId,
  projectId,
}: Params) {
  const supabase = await createClient();

  const { data: founder, error } =
    await supabase
      .from("founder_progress")
      .select("*")
      .eq("user_id", userId)
      .eq("project_id", projectId)
      .single();

  if (error || !founder) {
    throw new Error(
      "Founder progress not found."
    );
  }

  // Calculate new streak

  const streak = calculateStreak(
    founder.streak,
    founder.last_completed_at
  );

  const tasksCompleted =
    founder.tasks_completed + 1;

  // Update founder statistics only

  const { data: updated, error: updateError } =
    await supabase
      .from("founder_progress")
      .update({
        streak,

        tasks_completed:
          tasksCompleted,

        last_completed_at:
          new Date().toISOString(),

        updated_at:
          new Date().toISOString(),
      })
      .eq("id", founder.id)
      .select()
      .single();

  if (updateError) {
    throw updateError;
  }

  return {
    founder: updated,

    streak,

    tasksCompleted,
  };
}