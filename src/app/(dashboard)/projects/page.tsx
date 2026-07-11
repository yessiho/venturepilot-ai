import Link from "next/link";

import { createClient } from "@/lib/auth/server";

import ProjectHeader from "@/components/projects/project-header";
import ProjectAnalytics from "@/components/projects/project-analytics";
import ProjectStats from "@/components/projects/project-stats";
import ProjectCharts from "@/components/projects/project-charts";
import ProjectToolbar from "@/components/projects/project-toolbar";
import ProjectList from "@/components/projects/project-list";

import { Button } from "@/components/ui/button";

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

  // ==========================
  // Dynamic Statistics
  // ==========================

  const total = projects?.length ?? 0;

  const stageCounts =
    projects?.reduce((acc, project) => {
      const stage = project.stage || "Unknown";

      acc[stage] = (acc[stage] || 0) + 1;
      return acc;
    }, {} as Record<string, number>) ?? {};

  // ==========================
  // Analytics
  // ==========================

  const now = new Date();

  const createdThisMonth =
    projects?.filter((project) => {
      const created = new Date(project.created_at);

      return (
        created.getMonth() === now.getMonth() &&
        created.getFullYear() === now.getFullYear()
      );
    }).length ?? 0;

  const mostActiveStage =
    Object.entries(stageCounts).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] ?? "None";

  const completion =
    total === 0
      ? 0
      : Math.round(
          (((stageCounts["Growth"] ?? 0) +
            (stageCounts["Scaling"] ?? 0)) /
            total) *
            100
        );

  // ==========================
  // Monthly Growth Data
  // ==========================

  const monthlyMap = new Map<string, number>();

  projects?.forEach((project) => {
    const date = new Date(project.created_at);

    const month = date.toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    monthlyMap.set(
      month,
      (monthlyMap.get(month) ?? 0) + 1
    );
  });

  const monthlyData = Array.from(
    monthlyMap,
    ([month, projects]) => ({
      month,
      projects,
    })
  );

  return (
    <div className="space-y-8">
      <ProjectHeader />

      <ProjectAnalytics
        total={total}
        createdThisMonth={createdThisMonth}
        mostActiveStage={mostActiveStage}
        completion={completion}
      />

      <ProjectStats
        total={total}
        stageCounts={stageCounts}
      />

      <ProjectCharts
        stageCounts={stageCounts}
        monthlyData={monthlyData}
      />

      <ProjectToolbar totalProjects={total} />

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