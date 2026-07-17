import {
  BadgeCheck,
  Rocket,
  Trophy,
  Users,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  completed: number;
};

export default function CoachMilestones({
  completed,
}: Props) {
  const milestones = [
    {
      icon: Users,
      title: "Customer Discovery",
      unlocked: completed >= 2,
    },
    {
      icon: BadgeCheck,
      title: "Problem Validated",
      unlocked: completed >= 5,
    },
    {
      icon: Trophy,
      title: "Investor Ready",
      unlocked: completed >= 8,
    },
    {
      icon: Rocket,
      title: "Launch Ready",
      unlocked: completed >= 12,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Achievement Badges
        </CardTitle>
      </CardHeader>

      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {milestones.map((badge) => {
          const Icon = badge.icon;

          return (
            <div
              key={badge.title}
              className={`rounded-xl border p-5 text-center transition ${
                badge.unlocked
                  ? "border-primary bg-primary/5"
                  : "opacity-40"
              }`}
            >
              <Icon className="mx-auto mb-3 h-10 w-10 text-primary" />

              <h4 className="font-semibold">
                {badge.title}
              </h4>

              <p className="mt-2 text-sm">
                {badge.unlocked
                  ? "Unlocked"
                  : "Locked"}
              </p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}