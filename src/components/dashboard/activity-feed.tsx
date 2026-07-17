"use client";

import {
  CheckCircle2,
  Sparkles,
  Trophy,
  Rocket,
  Clock3,
} from "lucide-react";

type Activity = {
  id: string;
  type:
    | "task"
    | "level"
    | "report"
    | "launch";
  title: string;
  description: string;
  createdAt: string;
};

type Props = {
  activities: Activity[];
};

function getActivityIcon(
  type: Activity["type"]
) {
  switch (type) {
    case "level":
      return Trophy;

    case "report":
      return Sparkles;

    case "launch":
      return Rocket;

    default:
      return CheckCircle2;
  }
}

function getActivityColor(
  type: Activity["type"]
) {
  switch (type) {
    case "level":
      return "bg-amber-100 text-amber-600 dark:bg-amber-950/30";

    case "report":
      return "bg-primary/10 text-primary";

    case "launch":
      return "bg-green-100 text-green-600 dark:bg-green-950/30";

    default:
      return "bg-blue-100 text-blue-600 dark:bg-blue-950/30";
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ActivityFeed({
  activities,
}: Props) {
  return (
    <section className="rounded-3xl border bg-card p-8 shadow-sm">

      <div className="mb-8">

        <h2 className="text-2xl font-bold">
          Activity Feed
        </h2>

        <p className="mt-2 text-muted-foreground">
          Your latest founder achievements and
          startup progress.
        </p>

      </div>

      {activities.length === 0 ? (
        <div className="rounded-2xl border border-dashed py-12 text-center">

          <Clock3 className="mx-auto h-12 w-12 text-muted-foreground" />

          <h3 className="mt-4 text-lg font-semibold">
            No activity yet
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Complete your first coach task to
            begin your founder journey.
          </p>

        </div>
      ) : (
        <div className="space-y-6">

          {activities.map((activity) => {
            const Icon =
              getActivityIcon(activity.type);

            return (
              <div
                key={activity.id}
                className="flex gap-5"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${getActivityColor(
                    activity.type
                  )}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div className="flex-1">

                  <div className="flex items-center justify-between">

                    <h3 className="font-semibold">
                      {activity.title}
                    </h3>

                    <span className="text-xs text-muted-foreground">
                      {formatDate(
                        activity.createdAt
                      )}
                    </span>

                  </div>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {activity.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </section>
  );
}