"use client";

import { useTransition } from "react";
import {
  ArrowUp,
  Briefcase,
 CheckCircle2,
  Clock3,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  TrendingUp,
  Users,
} from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

import { toggleCoachTask } from "@/actions/toggle-coach-task";

type Props = {
  task: {
    id: string;
    title: string;
    description: string;
    category: string;
    priority: "high" | "medium" | "low";
    impact?: number;
    estimated_score?: number;
    completed: boolean;
  };
};

function getCategoryIcon(category: string) {
  switch (category) {
    case "Market":
      return (
        <Users className="h-5 w-5 text-blue-600" />
      );

    case "Problem":
      return (
        <ShieldAlert className="h-5 w-5 text-red-500" />
      );

    case "Solution":
      return (
        <Lightbulb className="h-5 w-5 text-yellow-500" />
      );

    case "Competition":
      return (
        <Target className="h-5 w-5 text-purple-500" />
      );

    case "Business Model":
      return (
        <Briefcase className="h-5 w-5 text-green-600" />
      );

    case "Investor":
      return (
        <Trophy className="h-5 w-5 text-amber-500" />
      );

    default:
      return (
        <Sparkles className="h-5 w-5 text-primary" />
      );
  }
}

function getPriorityBadge(
  priority: "high" | "medium" | "low"
) {
  switch (priority) {
    case "high":
      return (
        <Badge className="border-red-200 bg-red-100 text-red-700 hover:bg-red-100">
          🔥 High Priority
        </Badge>
      );

    case "medium":
      return (
        <Badge className="border-yellow-200 bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          ⚡ Medium
        </Badge>
      );

    default:
      return (
        <Badge className="border-green-200 bg-green-100 text-green-700 hover:bg-green-100">
          ✅ Low
        </Badge>
      );
  }
}

export default function CoachTaskItem({
  task,
}: Props) {
  const [pending, startTransition] =
    useTransition();

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        task.completed
          ? "border-green-300 bg-gradient-to-r from-green-50 to-emerald-50"
          : "bg-card hover:border-primary/40"
      }`}
    >
      {/* Accent */}

      <div
        className={`absolute left-0 top-0 h-full w-1 ${
          task.completed
            ? "bg-green-500"
            : "bg-primary"
        }`}
      />

      {/* Completed Ribbon */}

      {task.completed && (
        <div className="absolute right-4 top-4 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white shadow">
          Completed ✓
        </div>
      )}

      <div className="flex items-start justify-between p-6">
        <div className="flex flex-1 gap-5">
          <div className="rounded-xl bg-primary/10 p-3">
            {getCategoryIcon(task.category)}
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h3
                  className={`text-lg font-bold ${
                    task.completed
                      ? "line-through text-muted-foreground"
                      : ""
                  }`}
                >
                  {task.title}
                </h3>

                {getPriorityBadge(
                  task.priority
                )}
              </div>

              <p className="leading-7 text-muted-foreground">
                {task.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                {task.category}
              </Badge>
            </div>

            {/* Metrics */}

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />

                  <span className="text-xs text-muted-foreground">
                    Score Gain
                  </span>
                </div>

                <div className="font-bold text-primary">
                  +
                  {task.estimated_score ??
                    5}
                </div>
              </div>

              <div className="rounded-xl bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <ArrowUp className="h-4 w-4 text-emerald-600" />

                  <span className="text-xs text-muted-foreground">
                    Impact
                  </span>
                </div>

                <div className="font-bold">
                  {task.impact ?? 5}/5
                </div>
              </div>

              <div className="rounded-xl bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-blue-600" />

                  <span className="text-xs text-muted-foreground">
                    Time
                  </span>
                </div>

                <div className="font-bold">
                  30 mins
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ml-6">
          <Checkbox
            checked={task.completed}
            disabled={pending}
            className="h-6 w-6"
            onCheckedChange={(checked) =>
              startTransition(() =>
                toggleCoachTask(
                  task.id,
                  Boolean(checked)
                )
              )
            }
          />
        </div>
      </div>
    </div>
  );
}