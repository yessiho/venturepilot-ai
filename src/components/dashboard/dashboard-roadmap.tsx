"use client";

import {
  CheckCircle2,
  Circle,
  Rocket,
  Lightbulb,
  Users,
  Package,
  TrendingUp,
  Landmark,
} from "lucide-react";

type Props = {
  score: number;
};

type Stage = {
  title: string;
  description: string;
  icon: React.ElementType;
};

const stages: Stage[] = [
  {
    title: "Idea",
    description: "Define the startup vision",
    icon: Lightbulb,
  },
  {
    title: "Validation",
    description: "Validate customer demand",
    icon: Users,
  },
  {
    title: "MVP",
    description: "Build your first product",
    icon: Package,
  },
  {
    title: "Launch",
    description: "Release to customers",
    icon: Rocket,
  },
  {
    title: "Growth",
    description: "Scale acquisition",
    icon: TrendingUp,
  },
  {
    title: "Investment",
    description: "Raise capital",
    icon: Landmark,
  },
];

function getCurrentStage(score: number) {
  if (score >= 90) return 5;
  if (score >= 75) return 4;
  if (score >= 60) return 3;
  if (score >= 40) return 2;
  if (score >= 20) return 1;

  return 0;
}

export default function DashboardRoadmap({
  score,
}: Props) {
  const currentStage =
    getCurrentStage(score);

  return (
    <section className="rounded-3xl border bg-card p-8 shadow-sm">

      <div className="mb-8">

        <h2 className="text-2xl font-bold">
          Startup Roadmap
        </h2>

        <p className="mt-2 text-muted-foreground">
          Follow the journey from idea to an
          investor-ready startup.
        </p>

      </div>

      <div className="space-y-6">

        {stages.map((stage, index) => {
          const Icon = stage.icon;

          const completed =
            index < currentStage;

          const active =
            index === currentStage;

          return (
            <div
              key={stage.title}
              className="flex gap-5"
            >
              {/* Timeline */}

              <div className="flex flex-col items-center">

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
                    completed
                      ? "bg-green-600 text-white"
                      : active
                      ? "bg-primary text-white ring-4 ring-primary/20"
                      : "bg-muted"
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : active ? (
                    <Icon className="h-6 w-6" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </div>

                {index <
                  stages.length - 1 && (
                  <div
                    className={`mt-2 h-12 w-[2px] ${
                      completed
                        ? "bg-green-600"
                        : "bg-border"
                    }`}
                  />
                )}

              </div>

              {/* Content */}

              <div className="flex-1 pb-8">

                <div className="flex items-center gap-3">

                  <h3
                    className={`text-lg font-semibold ${
                      completed
                        ? "text-green-600"
                        : active
                        ? "text-primary"
                        : ""
                    }`}
                  >
                    {stage.title}
                  </h3>

                  {completed && (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-950/30 dark:text-green-400">
                      Completed
                    </span>
                  )}

                  {active && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Current Stage
                    </span>
                  )}

                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {stage.description}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}