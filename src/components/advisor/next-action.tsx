import {
  ArrowRight,
  Clock3,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import PriorityBadge from "./priority-badge";
import ImpactMeter from "./impact-meter";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type Props = {
  action: {
    title: string;
    description: string;
    priority: "high" | "medium" | "low";
    impact: number;
    estimatedScore: number;
    reason: string;
  };
};

export default function NextAction({
  action,
}: Props) {
  return (
    <div className="rounded-2xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top */}

      <div className="space-y-6 p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3">
                <Target className="h-6 w-6 text-primary" />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Highest Impact Recommendation
                </p>

                <h2 className="text-3xl font-bold leading-tight">
                  {action.title}
                </h2>
              </div>
            </div>

            <p className="max-w-3xl text-base leading-7 text-muted-foreground">
              {action.description}
            </p>
          </div>

          <PriorityBadge
            priority={action.priority}
          />
        </div>

        <Separator />

        {/* Metrics */}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-muted/30 p-5">
            <div className="mb-3 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />

              <span className="text-sm font-medium text-muted-foreground">
                Estimated Gain
              </span>
            </div>

            <div className="text-3xl font-bold text-primary">
              +{action.estimatedScore}
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              Business Health Score
            </p>
          </div>

          <div className="rounded-xl border bg-muted/30 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-500" />

              <span className="text-sm font-medium text-muted-foreground">
                Impact Level
              </span>
            </div>

            <ImpactMeter
              impact={action.impact}
            />
          </div>

          <div className="rounded-xl border bg-muted/30 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Clock3 className="h-5 w-5 text-indigo-500" />

              <span className="text-sm font-medium text-muted-foreground">
                Estimated Time
              </span>
            </div>

            <div className="text-3xl font-bold">
              30
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              Minutes
            </p>
          </div>
        </div>

        {/* Why */}

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
          <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="h-5 w-5 text-primary" />
            Why this matters
          </h3>

          <p className="leading-7 text-muted-foreground">
            {action.reason}
          </p>
        </div>

        {/* CTA */}

        <div className="flex flex-col gap-4 border-t pt-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Complete this milestone to strengthen your
              startup and improve investor readiness.
            </p>
          </div>

          <Button
            size="lg"
            className="rounded-xl px-8 shadow-md transition hover:shadow-lg"
          >
            Start This Task

            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}