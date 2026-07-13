import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Sparkles,
  FileText,
} from "lucide-react";

import { createClient } from "@/lib/auth/server";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Button
            asChild
            variant="outline"
          >
            <Link href="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>

          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link
                href={`/projects/${project.id}/generate`}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Generate AI Report
              </Link>
            </Button>

            <Button
              asChild
              variant="secondary"
            >
              <Link
                href={`/projects/${project.id}/reports`}
              >
                <FileText className="mr-2 h-4 w-4" />
                View Reports
              </Link>
            </Button>

            <Button
              asChild
              variant="secondary"
            >
              <Link
                href={`/projects/${project.id}/edit`}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </Button>

            <Button
              variant="destructive"
              disabled
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {project.name}
          </h1>

          <p className="mt-2 text-muted-foreground">
            {project.description}
          </p>
        </div>
      </div>

      {/* Project Summary */}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>
              Project Information
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Industry
              </p>

              <p className="font-medium">
                {project.industry}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Stage
              </p>

              <Badge>{project.stage}</Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Created
              </p>

              <p>
                {new Date(
                  project.created_at
                ).toLocaleDateString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              Target Market
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p>
              {project.target_market ||
                "No target market provided."}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Problem</CardTitle>
          </CardHeader>

          <CardContent>
            <p>
              {project.problem ||
                "No problem description."}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Solution</CardTitle>
          </CardHeader>

          <CardContent>
            <p>
              {project.solution ||
                "No solution provided."}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}