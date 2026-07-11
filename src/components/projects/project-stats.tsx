import {
  FolderKanban,
  Lightbulb,
  Rocket,
  FlaskConical,
  TrendingUp,
  BarChart3,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type Props = {
  total: number;
  stageCounts: Record<string, number>;
};

const stages = {
  Idea: {
    icon: Lightbulb,
    color: "text-yellow-500",
    bg: "bg-yellow-100 dark:bg-yellow-950",
  },
  MVP: {
    icon: Rocket,
    color: "text-blue-500",
    bg: "bg-blue-100 dark:bg-blue-950",
  },
  Beta: {
    icon: FlaskConical,
    color: "text-purple-500",
    bg: "bg-purple-100 dark:bg-purple-950",
  },
  Growth: {
    icon: TrendingUp,
    color: "text-green-500",
    bg: "bg-green-100 dark:bg-green-950",
  },
  Scaling: {
    icon: BarChart3,
    color: "text-red-500",
    bg: "bg-red-100 dark:bg-red-950",
  },
};

export default function ProjectStats({
  total,
  stageCounts,
}: Props) {
  return (
    <div className="space-y-6">
      {/* Hero Card */}

      <Card className="overflow-hidden">
        <CardContent className="flex items-center justify-between p-8">
          <div>
            <p className="text-sm text-muted-foreground">
              Total Projects
            </p>

            <h2 className="mt-2 text-5xl font-bold">
              {total}
            </h2>

            <p className="mt-2 text-sm text-green-600">
              Your startup portfolio
            </p>
          </div>

          <div className="rounded-2xl bg-primary/10 p-5">
            <FolderKanban className="h-12 w-12 text-primary" />
          </div>
        </CardContent>
      </Card>

      {/* Stage Cards */}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(stageCounts).map(
          ([stage, count]) => {
            const config =
              stages[stage as keyof typeof stages];

            const Icon =
              config?.icon ?? FolderKanban;

            const percent =
              total === 0
                ? 0
                : Math.round((count / total) * 100);

            return (
              <Card
                key={stage}
                className="transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="space-y-5 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {stage}
                      </p>

                      <h3 className="text-4xl font-bold">
                        {count}
                      </h3>
                    </div>

                    <div
                      className={`rounded-xl p-3 ${config?.bg}`}
                    >
                      <Icon
                        className={`h-7 w-7 ${config?.color}`}
                      />
                    </div>
                  </div>

                  <Progress value={percent} />

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {percent}% of projects
                    </span>

                    <span className="font-medium">
                      {count}/{total}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          }
        )}
      </div>
    </div>
  );
}