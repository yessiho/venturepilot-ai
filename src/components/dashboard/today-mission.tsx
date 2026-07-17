"use client";

import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Clock3,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Props = {
  title: string;
  description: string;
  reason: string;

  priority: "high" | "medium" | "low";

  estimatedXP: number;

  estimatedScore: number;

  projectId: string;
};

function priorityColor(
  priority: Props["priority"]
) {
  switch (priority) {
    case "high":
      return "bg-red-500";

    case "medium":
      return "bg-amber-500";

    default:
      return "bg-green-600";
  }
}

export default function TodayMission({
  title,
  description,
  reason,
  priority,
  estimatedXP,
  estimatedScore,
  projectId,
}: Props) {
  return (
    <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">

      {/* Header */}

      <div className="border-b bg-primary/5 px-8 py-6">

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <Brain className="h-6 w-6 text-primary" />

              <h2 className="text-2xl font-bold">
                Today's Mission
              </h2>

            </div>

            <p className="mt-2 text-muted-foreground">
              AI selected the highest-impact task
              for your startup today.
            </p>

          </div>

          <Badge
            className={priorityColor(priority)}
          >
            {priority.toUpperCase()}
          </Badge>

        </div>

      </div>

      {/* Content */}

      <div className="space-y-8 p-8">

        <div>

          <h3 className="text-3xl font-bold">
            {title}
          </h3>

          <p className="mt-3 text-muted-foreground">
            {description}
          </p>

        </div>

        {/* Metrics */}

        <div className="grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border p-5">

            <Sparkles className="mb-3 h-6 w-6 text-primary" />

            <div className="text-3xl font-black">
              +{estimatedXP}
            </div>

            <p className="text-sm text-muted-foreground">
              Founder XP
            </p>

          </div>

          <div className="rounded-2xl border p-5">

            <TrendingUp className="mb-3 h-6 w-6 text-green-600" />

            <div className="text-3xl font-black">
              +{estimatedScore}
            </div>

            <p className="text-sm text-muted-foreground">
              Business Score
            </p>

          </div>

          <div className="rounded-2xl border p-5">

            <Clock3 className="mb-3 h-6 w-6 text-orange-500" />

            <div className="text-3xl font-black">
              20m
            </div>

            <p className="text-sm text-muted-foreground">
              Estimated Time
            </p>

          </div>

        </div>

        {/* AI Reason */}

        <div className="rounded-2xl bg-muted/50 p-6">

          <div className="flex items-start gap-3">

            <Target className="mt-1 h-5 w-5 text-primary" />

            <div>

              <p className="font-semibold">
                Why this matters
              </p>

              <p className="mt-2 text-muted-foreground">
                {reason}
              </p>

            </div>

          </div>

        </div>

        {/* CTA */}

        <div className="flex flex-wrap gap-4">

          <Button
            asChild
            size="lg"
          >
            <Link href={`/projects/${projectId}`}>
              Start Mission

              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
          >
            <Link href={`/projects/${projectId}/reports`}>
              View AI Report
            </Link>
          </Button>

        </div>

      </div>

    </section>
  );
}