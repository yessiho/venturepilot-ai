import {
  Flame,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

type Props = {
  streak: number;
};

export default function CoachStreak({
  streak,
}: Props) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">
            Founder Streak
          </p>

          <h3 className="text-3xl font-bold">
            {streak} Days
          </h3>

          <p className="text-sm text-muted-foreground">
            Keep completing tasks daily.
          </p>
        </div>

        <Flame className="h-12 w-12 text-orange-500" />
      </CardContent>
    </Card>
  );
}