import Link from "next/link";
import { FolderOpen } from "lucide-react";

import { createClient } from "@/lib/auth/server";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

export default async function RecentProjects() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: projects } = await supabase
    .from("projects")
    .select("id, name, stage, created_at")
    .eq("user_id", user.id)
    .order("created_at", {
      ascending: false,
    })
    .limit(5);

  return (
    <Card className="mt-8">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Projects</CardTitle>

        <Button
          asChild
          variant="ghost"
          size="sm"
        >
          <Link href="/projects">
            View All
          </Link>
        </Button>
      </CardHeader>

      <CardContent>
        {!projects || projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <FolderOpen className="mb-4 h-14 w-14 text-muted-foreground" />

            <h3 className="text-lg font-semibold">
              No projects yet
            </h3>

            <p className="mb-6 text-center text-muted-foreground">
              Create your first startup project to begin using VenturePilot AI.
            </p>

            <Button asChild>
              <Link href="/projects/new">
                Create Project
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="block rounded-lg border p-4 transition hover:bg-muted"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">
                      {project.name}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {project.stage}
                    </p>
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {new Date(
                      project.created_at
                    ).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}