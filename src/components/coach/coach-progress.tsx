import {
  CheckCircle2,
  Trophy,
  Rocket,
  Target,
  ArrowUpRight,
} from "lucide-react";

import { Progress } from "@/components/ui/progress";

type Props = {
  completed: number;
  total: number;
};

export default function CoachProgress({
  completed,
  total,
}: Props) {
  const value =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  function getMilestone() {
    if (value >= 100)
      return {
        title: "Startup Launch Ready",
        subtitle:
          "Congratulations! Your startup is prepared for fundraising and growth.",
        color:
          "text-green-600 dark:text-green-400",
        bg:
          "from-green-500/10 to-emerald-500/10",
        icon: Rocket,
      };

    if (value >= 75)
      return {
        title: "Investor Ready",
        subtitle:
          "Your business foundation is becoming attractive to investors.",
        color:
          "text-blue-600 dark:text-blue-400",
        bg:
          "from-blue-500/10 to-cyan-500/10",
        icon: Trophy,
      };

    if (value >= 50)
      return {
        title: "Building Momentum",
        subtitle:
          "You're validating important assumptions and gaining traction.",
        color:
          "text-yellow-600 dark:text-yellow-400",
        bg:
          "from-yellow-500/10 to-orange-500/10",
        icon: Target,
      };

    if (value >= 25)
      return {
        title: "Getting Started",
        subtitle:
          "You've begun building a solid startup foundation.",
        color:
          "text-orange-600 dark:text-orange-400",
        bg:
          "from-orange-500/10 to-red-500/10",
        icon: CheckCircle2,
      };

    return {
      title: "Idea Stage",
      subtitle:
        "Complete your first coaching tasks to begin your startup journey.",
      color:
        "text-muted-foreground",
      bg:
        "from-muted/40 to-muted/10",
      icon: Target,
    };
  }

  const milestone = getMilestone();
  const Icon = milestone.icon;

  const nextMilestone =
    value < 25
      ? "Getting Started"
      : value < 50
      ? "Building Momentum"
      : value < 75
      ? "Investor Ready"
      : value < 100
      ? "Startup Launch Ready"
      : "Completed";

  return (
    <div className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm">
      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-xl font-bold">
            Startup Progress
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Complete AI Coach tasks to
            increase your startup health and
            investor readiness.
          </p>
        </div>

        <div className="rounded-xl bg-primary/10 px-6 py-4 text-center">
          <div className="text-4xl font-extrabold text-primary">
            {value}%
          </div>

          <div className="text-xs uppercase tracking-wide text-muted-foreground">
            Overall Progress
          </div>
        </div>
      </div>

      {/* Progress */}

      <div className="space-y-3">
        <Progress
          value={value}
          className="h-4"
        />

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            {completed} of {total} tasks
            completed
          </span>

          <span className="font-semibold">
            {value}%
          </span>
        </div>
      </div>

      {/* Milestone */}

      <div
        className={`rounded-2xl border bg-gradient-to-r ${milestone.bg} p-5 transition-all duration-300`}
      >
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-background p-3 shadow-sm">
            <Icon
              className={`h-7 w-7 ${milestone.color}`}
            />
          </div>

          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Current Milestone
            </p>

            <h4
              className={`mt-1 text-xl font-bold ${milestone.color}`}
            >
              {milestone.title}
            </h4>

            <p className="mt-2 text-sm text-muted-foreground">
              {milestone.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Stats */}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Tasks Remaining
          </p>

          <p className="mt-2 text-3xl font-bold">
            {total - completed}
          </p>
        </div>

        <div className="rounded-xl border p-4">
          <div className="flex items-center gap-2">
            <ArrowUpRight className="h-4 w-4 text-primary" />

            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Next Milestone
            </p>
          </div>

          <p className="mt-2 text-lg font-semibold">
            {nextMilestone}
          </p>
        </div>
      </div>
    </div>
  );
}