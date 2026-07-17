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

import { analyzeBusiness } from "@/lib/recommendations";
import { generateNextAction } from "@/lib/advisor";

import { createCoachTasks } from "@/actions/create-coach-tasks";

import StartupHealth from "@/components/dashboard/startup-health";
import FounderDashboard from "@/components/dashboard/founder-dashboard";

import CoachTaskList from "@/components/coach/coach-task-list";

import AdvisorCard from "@/components/advisor/advisor-card";
import { getFounderTitle } from "@/lib/gamification/founder-title";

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

  const supabase =
    await createClient();

  const {
    data: { user },
  } =
    await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  // ----------------------------------
  // Project
  // ----------------------------------

  const { data: project } =
    await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

  if (!project) {
    notFound();
  }

  // ----------------------------------
  // Reports
  // ----------------------------------

  const { count: reportsCount } =
    await supabase
      .from("reports")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq(
        "project_id",
        project.id
      );

  // ----------------------------------
  // Startup Analysis
  // ----------------------------------

  const analysis =
    analyzeBusiness(project);

  // ----------------------------------
  // Coach Tasks
  // ----------------------------------

  let { data: coachTasks } =
    await supabase
      .from("coach_tasks")
      .select("*")
      .eq(
        "project_id",
        project.id
      )
      .order("created_at", {
        ascending: true,
      });

  if (
    !coachTasks ||
    coachTasks.length === 0
  ) {
    await createCoachTasks(
      project
    );

    const { data } =
      await supabase
        .from("coach_tasks")
        .select("*")
        .eq(
          "project_id",
          project.id
        )
        .order("created_at", {
          ascending: true,
        });

    coachTasks = data ?? [];
  }

  // ----------------------------------
// Founder Progress
// ----------------------------------

let { data: founder } = await supabase
  .from("founder_progress")
  .select("*")
  .eq("project_id", project.id)
  .eq("user_id", user.id)
  .maybeSingle();

if (!founder) {
  const {
    data,
    error,
  } = await supabase
    .from("founder_progress")
    .insert({
      user_id: user.id,
      project_id: project.id,
      xp: 0,
      level: 1,
      streak: 0,
      tasks_completed: 0,
    })
    .select()
    .single();

  if (error) {
    console.error(
      "Failed to create founder progress:",
      error
    );

    throw error;
  }

  founder = data;
}

if (!founder) {
  throw new Error(
    "Founder progress could not be loaded."
  );
}
  // ----------------------------------
  // Convert DB Fields
  // ----------------------------------

  const mappedTasks = (
    coachTasks ?? []
  ).map((task) => ({
    ...task,
    estimatedScore:
      task.estimated_score,
  }));

  const completed =
    mappedTasks.filter(
      (task) => task.completed
    ).length;

 // ----------------------------------
// Dashboard Data
// ----------------------------------

const founderTitle =
  getFounderTitle(
    founder.level
  );

const todayMission =
  mappedTasks.find(
    (task) => !task.completed
  ) ?? null;

const nextAction =
  generateNextAction(
    analysis,
    mappedTasks
  );
  // ----------------------------------
  // Dashboard Activity Feed
  // ----------------------------------

  const activities =
    mappedTasks
      .filter(
        (task) =>
          task.completed &&
          task.completed_at
      )
      .slice(0, 10)
      .map((task) => ({
        id: task.id,
        type:
          "task" as const,
        title: task.title,
        description:
          task.description ??
          "Coach task completed.",
        createdAt:
          task.completed_at,
      }));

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

      {/* Startup Health */}

      <StartupHealth
        analysis={analysis}
      />

      {/* Founder Dashboard */}

      <FounderDashboard
        projectId={project.id}
        projectName={project.name}
        businessScore={analysis.overallScore}
        founder={{
          xp: founder.xp,
          level: founder.level,
          streak: founder.streak,
          title: founderTitle,
        }}
        completedTasks={completed}
        totalTasks={mappedTasks.length}
        reports={reportsCount ?? 0}
        mission={
          todayMission
            ? {
                title: todayMission.title,
                description:
                  todayMission.description,
                priority:
                  todayMission.priority,
                estimatedScore:
                  todayMission.estimatedScore,
              }
            : null
        }
        activities={activities}
      />

      {/* AI Advisor */}

      <AdvisorCard
        action={nextAction}
      />

      {/* Coach Tasks */}

      <CoachTaskList
        tasks={mappedTasks}
      />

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

              <Badge>
                {project.stage}
              </Badge>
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
              {project.target_market ??
                "No target market provided."}
            </p>
          </CardContent>

        </Card>

        <Card>

          <CardHeader>
            <CardTitle>
              Problem
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p>
              {project.problem ??
                "No problem description."}
            </p>
          </CardContent>

        </Card>

        <Card>

          <CardHeader>
            <CardTitle>
              Solution
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p>
              {project.solution ??
                "No solution provided."}
            </p>
          </CardContent>

        </Card>

      </div>

    </div>
  );
}