"use client";

import {
  Sparkles,
  TrendingUp,
  Trophy,
  Star,
} from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type Props = {
  xp: number;
  level: number;
  progress: number;
  remainingXP: number;
  nextTitle?: string |null;
};

export default function XPBar({
  xp,
  level,
  progress,
  remainingXP,
  nextTitle,
}: Props) {
  const maxLevel = !nextTitle;

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">

      {/* Header */}

      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6">

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <Sparkles className="h-5 w-5 text-primary" />

              <h3 className="text-lg font-bold">
                Founder Experience
              </h3>

            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Complete startup tasks to gain XP,
              unlock founder levels and achievements.
            </p>

          </div>

          <div className="text-right">

            <div className="text-4xl font-extrabold text-primary">
              {xp}
            </div>

            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Total XP
            </div>

          </div>

        </div>

      </div>

      {/* Body */}

      <div className="space-y-6 p-6">

        <div className="flex items-center justify-between">

          <Badge
            variant="secondary"
            className="px-4 py-1 text-sm"
          >
            <Star className="mr-2 h-4 w-4" />
            Level {level}
          </Badge>

          <span className="text-sm font-semibold">
            {progress}% Complete
          </span>

        </div>

        <Progress
          value={progress}
          className="h-4"
        />

        <div className="flex items-center justify-between text-sm">

          <span className="text-muted-foreground">
            Current Progress
          </span>

          <span className="font-semibold">
            {progress}%
          </span>

        </div>

        {/* Next Goal */}

        <div className="rounded-xl border bg-muted/40 p-5">

          <div className="flex gap-4">

            <div className="rounded-full bg-primary/10 p-3">

              {maxLevel ? (
                <Trophy className="h-6 w-6 text-yellow-500" />
              ) : (
                <TrendingUp className="h-6 w-6 text-primary" />
              )}

            </div>

            <div className="flex-1">

              <h4 className="font-semibold">
                {maxLevel
                  ? "Founder Mastered"
                  : "Next Level"}
              </h4>

              {maxLevel ? (
                <p className="mt-2 text-sm font-medium text-green-600">
                  🎉 Congratulations! You've reached the
                  highest Founder Rank.
                </p>
              ) : (
                <>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Earn another{" "}
                    <span className="font-bold text-primary">
                      {remainingXP} XP
                    </span>{" "}
                    to unlock
                  </p>

                  <p className="mt-1 text-lg font-bold text-primary">
                    {nextTitle}
                  </p>
                </>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}