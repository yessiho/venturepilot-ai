"use client";

import {
  Sparkles,
  Trophy,
  Rocket,
  Star,
  Crown,
  Award,
  CheckCircle2,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

type Props = {
  open: boolean;
  level: number;
  title: string;
  unlocked?: string[];
  onClose: () => void;
};

export default function LevelUpDialog({
  open,
  level,
  title,
  unlocked = [],
  onClose,
}: Props) {
  return (
    <Dialog
      open={open}
      onOpenChange={onClose}
    >
      <DialogContent className="max-w-2xl overflow-hidden border-0 p-0 shadow-2xl">

        {/* Background Decoration */}

        <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />

        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />

        {/* Hero */}

        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-indigo-600 to-violet-700 px-10 py-12 text-center text-white">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_40%)]" />

          <div className="relative">

            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white/15 shadow-2xl backdrop-blur">

              <Trophy className="h-14 w-14 text-yellow-300" />

            </div>

            <div className="mt-6 flex items-center justify-center gap-2">

              <Sparkles className="h-6 w-6" />

              <span className="text-lg font-bold tracking-wider">
                LEVEL UP
              </span>

              <Sparkles className="h-6 w-6" />

            </div>

            <h1 className="mt-4 text-6xl font-black">
              LEVEL {level}
            </h1>

            <p className="mt-3 text-2xl font-semibold">
              {title}
            </p>

            <p className="mx-auto mt-4 max-w-lg text-sm text-white/80">
              Congratulations! You've grown as a founder
              and unlocked new opportunities on your startup
              journey.
            </p>

          </div>

        </div>

        {/* Body */}

        <div className="space-y-8 p-8">

          <DialogHeader className="text-left">

            <DialogTitle className="flex items-center gap-3 text-2xl">

              <Rocket className="h-6 w-6 text-primary" />

              New Founder Rewards

            </DialogTitle>

            <DialogDescription className="text-base">
              Every level represents real startup progress.
              Continue completing coach tasks to unlock more
              advanced guidance, achievements and founder perks.
            </DialogDescription>

          </DialogHeader>

          {/* Stats */}

          <div className="grid gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border bg-muted/40 p-5 text-center">

              <Crown className="mx-auto mb-3 h-8 w-8 text-yellow-500" />

              <div className="text-3xl font-bold">
                {level}
              </div>

              <div className="text-sm text-muted-foreground">
                Founder Level
              </div>

            </div>

            <div className="rounded-2xl border bg-muted/40 p-5 text-center">

              <Award className="mx-auto mb-3 h-8 w-8 text-primary" />

              <div className="text-3xl font-bold">
                {unlocked.length}
              </div>

              <div className="text-sm text-muted-foreground">
                Rewards
              </div>

            </div>

            <div className="rounded-2xl border bg-muted/40 p-5 text-center">

              <Rocket className="mx-auto mb-3 h-8 w-8 text-green-600" />

              <div className="text-3xl font-bold">
                🚀
              </div>

              <div className="text-sm text-muted-foreground">
                Startup Growth
              </div>

            </div>

          </div>

          {/* Rewards */}

          {unlocked.length > 0 ? (

            <div>

              <h3 className="mb-4 font-semibold">
                Newly Unlocked
              </h3>

              <div className="space-y-3">

                {unlocked.map((reward) => (

                  <div
                    key={reward}
                    className="flex items-center gap-4 rounded-2xl border bg-primary/5 p-4 transition hover:bg-primary/10"
                  >

                    <div className="rounded-full bg-primary/10 p-3">

                      <CheckCircle2 className="h-6 w-6 text-primary" />

                    </div>

                    <div>

                      <p className="font-semibold">
                        {reward}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        Successfully unlocked with your new founder level.
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ) : (

            <div className="rounded-2xl border bg-muted/40 p-8 text-center">

              <Star className="mx-auto mb-4 h-12 w-12 text-yellow-500" />

              <h3 className="text-lg font-semibold">
                Bigger Rewards Await
              </h3>

              <p className="mt-3 text-sm text-muted-foreground">
                Continue completing Startup Coach tasks,
                earn more XP, unlock achievements, and
                climb the Founder Leaderboard.
              </p>

            </div>

          )}

          {/* Footer */}

          <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-6 text-center">

            <p className="text-lg font-semibold">
              🎉 You're becoming an exceptional founder.
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Every completed task strengthens your startup,
              increases your Founder XP, and prepares you for launch.
            </p>

          </div>

          <Button
            size="lg"
            className="h-12 w-full text-base font-semibold"
            onClick={onClose}
          >
            Continue Building 🚀
          </Button>

        </div>

      </DialogContent>
    </Dialog>
  );
}