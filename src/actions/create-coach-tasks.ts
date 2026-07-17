"use server";

import { createClient } from "@/lib/auth/server";
import { generateCoachTasks } from "@/lib/coach/tasks";

export async function createCoachTasks(project: any) {
  const supabase = await createClient();

  const tasks = generateCoachTasks(project);

  const rows = tasks.map((task) => ({
    project_id: project.id,
    title: task.title,
    description: task.description,
    category: task.category,
    priority: task.priority,
    completed: false,
  }));

  // Prevent duplicate tasks for the same project
  const { data: existingTasks } = await supabase
    .from("coach_tasks")
    .select("id")
    .eq("project_id", project.id)
    .limit(1);

  if (existingTasks && existingTasks.length > 0) {
    return;
  }

  const { error } = await supabase
    .from("coach_tasks")
    .insert(rows);

  if (error) {
    throw error;
  }
}