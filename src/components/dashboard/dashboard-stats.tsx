"use client";

import {
  Activity,
  Trophy,
  CheckCircle2,
  Flame,
  Sparkles,
  BarChart3,
  TrendingUp,
} from "lucide-react";

type Props = {
  businessScore?: number;
  level: number;
  xp: number;
  completedTasks: number;
  totalTasks: number;
  streak: number;
  reports: number;
};

export default function DashboardStats({
  businessScore = 0,
  level,
  xp,
  completedTasks,
  totalTasks,
  streak,
  reports,
}: Props) {
  const progress =
    totalTasks > 0
      ? Math.round(
          (completedTasks / totalTasks) *
            100
        )
      : 0;

  const stats = [
    {
      title: "Business Score",
      value: businessScore,
      suffix: "/100",
      icon: Activity,
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950/30",
    },
    {
      title: "Founder XP",
      value: xp.toLocaleString(),
      suffix: " XP",
      icon: Sparkles,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Founder Level",
      value: level,
      icon: Trophy,
      color: "text-amber-500",
      bg: "bg-amber-100 dark:bg-amber-950/30",
    },
    {
      title: "Coach Progress",
      value: `${completedTasks}/${totalTasks}`,
      suffix: ` (${progress}%)`,
      icon: CheckCircle2,
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950/30",
    },
    {
      title: "Current Streak",
      value: streak,
      suffix: streak === 1 ? " Day" : " Days",
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-100 dark:bg-orange-950/30",
    },
    {
      title: "AI Reports",
      value: reports,
      icon: BarChart3,
      color: "text-violet-600",
      bg: "bg-violet-100 dark:bg-violet-950/30",
    },
  ];

  return (
    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="group rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>

                <div className="mt-4 flex flex-wrap items-end gap-1">
                  <span className="text-4xl font-black tracking-tight">
                    {stat.value}
                  </span>

                  {stat.suffix && (
                    <span className="pb-1 text-sm text-muted-foreground">
                      {stat.suffix}
                    </span>
                  )}
                </div>
              </div>

              <div
                className={`rounded-2xl p-3 transition-transform duration-300 group-hover:scale-110 ${stat.bg}`}
              >
                <Icon
                  className={`h-6 w-6 ${stat.color}`}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />

              <span className="font-medium text-green-600">
                Growing
              </span>

              <span className="text-muted-foreground">
                compared to last week
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}