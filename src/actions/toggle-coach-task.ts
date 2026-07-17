"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/auth/server";

import { awardXP } from "./award-xp";

export async function toggleCoachTask(
  id: string,
  completed: boolean
) {
  const supabase = await createClient();

  // ----------------------------------
  // Load task
  // ----------------------------------

  const { data: task } = await supabase
    .from("coach_tasks")
    .select("*")
    .eq("id", id)
    .single();

  if (!task) {
    throw new Error("Task not found.");
  }

  // ----------------------------------
  // Update task
  // ----------------------------------

  await supabase
    .from("coach_tasks")
    .update({
      completed,
      completed_at: completed
        ? new Date().toISOString()
        : null,
    })
    .eq("id", id);

  // ----------------------------------
  // Award XP only when task is completed
  // ----------------------------------

  if (completed) {
    await awardXP({
      projectId: task.project_id,
      task: {
        title: task.title,
        priority: task.priority,
      },
    });
  }

  // ----------------------------------
  // Refresh UI
  // ----------------------------------

  revalidatePath(`/projects/${task.project_id}`);
  revalidatePath("/projects");
}