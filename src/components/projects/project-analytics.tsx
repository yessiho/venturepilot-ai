import {
  FolderKanban,
  CalendarDays,
  Trophy,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

type Props = {
  total: number;
  createdThisMonth: number;
  mostActiveStage: string;
  completion: number;
};

export default function ProjectAnalytics({
  total,
  createdThisMonth,
  mostActiveStage,
  completion,
}: Props) {
  const cards = [
    {
      title: "Total Projects",
      value: total,
      icon: FolderKanban,
    },
    {
      title: "Created This Month",
      value: createdThisMonth,
      icon: CalendarDays,
    },
    {
      title: "Most Active Stage",
      value: mostActiveStage,
      icon: Trophy,
    },
    {
      title: "Completion",
      value: `${completion}%`,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card
            key={card.title}
            className="transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-muted-foreground">
                  {card.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {card.value}
                </h2>
              </div>

              <div className="rounded-xl bg-primary/10 p-3">
                <Icon className="h-7 w-7 text-primary" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}