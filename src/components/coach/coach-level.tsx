import {
  Crown,
  Rocket,
  Star,
  Trophy,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

type Props = {
  completed: number;
};

export default function CoachLevel({
  completed,
}: Props) {
  let level = 1;
  let title = "Idea Explorer";
  let Icon = Star;
  let color = "text-slate-500";

  if (completed >= 3) {
    level = 2;
    title = "Problem Validator";
    Icon = Trophy;
    color = "text-blue-500";
  }

  if (completed >= 6) {
    level = 3;
    title = "Startup Builder";
    Icon = Rocket;
    color = "text-orange-500";
  }

  if (completed >= 10) {
    level = 4;
    title = "Investor Ready";
    Icon = Crown;
    color = "text-yellow-500";
  }

  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-6">
        <Icon className={`h-12 w-12 ${color}`} />

        <div>
          <p className="text-sm text-muted-foreground">
            Founder Level
          </p>

          <h3 className="text-xl font-bold">
            Level {level}
          </h3>

          <p className={color}>{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}