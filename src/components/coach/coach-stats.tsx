import {
  CheckCircle2,
  ListTodo,
  Target,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

type Props = {
  total: number;
  completed: number;
};

export default function CoachStats({
  total,
  completed,
}: Props) {
  const pending =
    total - completed;

  const progress =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  const stats = [
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      label: "Remaining",
      value: pending,
      icon: ListTodo,
      color: "text-orange-500",
    },
    {
      label: "Progress",
      value: `${progress}%`,
      icon: TrendingUp,
      color: "text-blue-500",
    },
    {
      label: "Total Tasks",
      value: total,
      icon: Target,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.label}>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  {item.label}
                </p>

                <p className="mt-1 text-2xl font-bold">
                  {item.value}
                </p>
              </div>

              <Icon
                className={`h-8 w-8 ${item.color}`}
              />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}