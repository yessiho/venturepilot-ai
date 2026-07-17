"use client";

import {
  Crown,
  Sparkles,
  TrendingUp,
  Award,
  Trophy,
  Rocket,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

type Props = {
  level: number;
  title: string;
  xp: number;
  nextLevel: number | null;
  remainingXP: number;
};

export default function LevelCard({
  level,
  title,
  xp,
  nextLevel,
  remainingXP,
}: Props) {
  const maxLevel = nextLevel === null;

  return (
    <div className="relative overflow-hidden rounded-3xl border bg-card shadow-sm">

      {/* Decorative Background */}

      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

      <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />

      <div className="relative p-8">

        {/* Header */}

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-6">

            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-xl">

              <Crown className="h-12 w-12" />

            </div>

            <div>

              <Badge className="mb-3 px-4 py-1">
                Founder Level {level}
              </Badge>

              <h2 className="text-4xl font-extrabold tracking-tight">
                {title}
              </h2>

              <p className="mt-3 max-w-xl text-muted-foreground">
                Continue completing startup coach tasks to
                unlock higher founder ranks, achievements,
                and exclusive milestones.
              </p>

            </div>

          </div>

          <div className="rounded-2xl border bg-primary/5 px-8 py-6 text-center">

            <div className="text-5xl font-extrabold text-primary">
              {level}
            </div>

            <div className="mt-1 text-sm text-muted-foreground">
              Current Founder Level
            </div>

          </div>

        </div>

        {/* Stats */}

        <div className="mt-10 grid gap-5 md:grid-cols-3">

          <div className="rounded-2xl border bg-background p-6 transition hover:-translate-y-1 hover:shadow-md">

            <Award className="mb-4 h-8 w-8 text-primary" />

            <div className="text-3xl font-bold">
              {xp}
            </div>

            <div className="mt-1 text-sm text-muted-foreground">
              Total Experience
            </div>

          </div>

          <div className="rounded-2xl border bg-background p-6 transition hover:-translate-y-1 hover:shadow-md">

            <TrendingUp className="mb-4 h-8 w-8 text-green-600" />

            {maxLevel ? (
              <>
                <div className="text-3xl font-bold text-green-600">
                  MAX
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  Highest Level Reached
                </div>
              </>
            ) : (
              <>
                <div className="text-3xl font-bold">
                  {remainingXP}
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  XP Remaining
                </div>
              </>
            )}

          </div>

          <div className="rounded-2xl border bg-background p-6 transition hover:-translate-y-1 hover:shadow-md">

            {maxLevel ? (
              <Trophy className="mb-4 h-8 w-8 text-yellow-500" />
            ) : (
              <Rocket className="mb-4 h-8 w-8 text-blue-600" />
            )}

            {maxLevel ? (
              <>
                <div className="text-xl font-bold text-yellow-600">
                  Founder Legend
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  Ultimate Rank
                </div>
              </>
            ) : (
              <>
                <div className="text-3xl font-bold">
                  {nextLevel}
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  Next Founder Level
                </div>
              </>
            )}

          </div>

        </div>

        {/* Bottom Banner */}

        <div className="mt-8 rounded-2xl border bg-muted/40 p-6">

          <div className="flex items-start gap-4">

            <Sparkles className="mt-1 h-6 w-6 text-primary" />

            <div>

              <h3 className="font-semibold">
                Founder Journey
              </h3>

              {maxLevel ? (
                <p className="mt-2 text-sm text-green-600">
                  🎉 Congratulations! You've reached the
                  highest founder rank. Continue completing
                  projects to maintain your legendary status.
                </p>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  Earn another{" "}
                  <span className="font-bold text-primary">
                    {remainingXP} XP
                  </span>{" "}
                  to unlock <strong>Level {nextLevel}</strong>{" "}
                  and continue your startup journey.
                </p>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}