"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/auth/server";
import {
  projectSchema,
  ProjectInput,
} from "@/lib/validations/project";

export async function createProject(data: ProjectInput) {
  const parsed = projectSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid project data.",
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: "You must be logged in.",
    };
  }

  const { error } = await supabase
    .from("projects")
    .insert({
      user_id: user.id,
      name: parsed.data.name,
      description: parsed.data.description,
      industry: parsed.data.industry,
      stage: parsed.data.stage,
      target_market: parsed.data.target_market,
      problem: parsed.data.problem,
      solution: parsed.data.solution,
    });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  redirect("/projects");
}