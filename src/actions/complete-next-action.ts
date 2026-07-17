"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/auth/server";

export async function completeNextAction(
  id: string,
  path: string
) {
  const supabase = await createClient();

  await supabase
    .from("coach_tasks")
    .update({
      completed: true,
    })
    .eq("id", id);

  revalidatePath(path);
}