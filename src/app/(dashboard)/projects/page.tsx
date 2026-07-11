import { createClient } from "@/lib/auth/server";

import ProjectHeader from "@/components/projects/project-header";
import ProjectToolbar from "@/components/projects/project-toolbar";
import ProjectList from "@/components/projects/project-list";

import { Button } from "@/components/ui/button";
import Link from "next/link";

type ProjectsPageProps = {
  searchParams: Promise<{
    search?: string;
    stage?: string;
  }>;
};

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  let query = supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id);

  if (params.search) {
    query = query.ilike("name", `%${params.search}%`);
  }

  if (params.stage) {
    query = query.eq("stage", params.stage);
  }

  const { data: projects, error } = await query.order(
    "created_at",
    {
      ascending: false,
    }
  );

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-600">
        Failed to load projects: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <ProjectHeader />

      <ProjectToolbar />

      {!projects || projects.length === 0 ? (
        <div className="rounded-lg border border-dashed py-16 text-center">
          <h2 className="text-xl font-semibold">
            No projects found
          </h2>

          <p className="mt-2 text-muted-foreground">
            {params.search || params.stage
              ? "Try changing your search or filter."
              : "Create your first startup project."}
          </p>

          <Button
            asChild
            className="mt-6"
          >
            <Link href="/projects/new">
              Create Project
            </Link>
          </Button>
        </div>
      ) : (
        <ProjectList projects={projects} />
      )}
    </div>
  );
}