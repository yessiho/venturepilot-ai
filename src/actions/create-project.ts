"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/auth/server";
import {
  ProjectInput,
  projectSchema,
} from "@/lib/validations/project";

export async function createProject(
  values: ProjectInput
) {
  const parsed = projectSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid form data.",
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: "Unauthorized.",
    };
  }

  const { error } = await supabase
    .from("projects")
    .insert({
      ...parsed.data,
      user_id: user.id,
    });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {
    success: true,
  };
}