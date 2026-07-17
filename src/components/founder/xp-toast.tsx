"use client";

import { useEffect } from "react";
import {
  Sparkles,
  Flame,
  TrendingUp,
  Trophy,
  Star,
} from "lucide-react";

type Props = {
  open: boolean;
  xp: number;
  title: string;
  streak?: number;
  onClose: () => void;
};

export default function XPToast({
  open,
  xp,
  title,
  streak,
  onClose,
}: Props) {
  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[390px] animate-in slide-in-from-bottom-8 fade-in duration-500">

      <div className="relative overflow-hidden rounded-3xl border bg-card shadow-2xl backdrop-blur">

        {/* Decorative Blur */}

        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

        {/* Header */}

        <div className="relative bg-gradient-to-r from-primary via-primary/90 to-indigo-600 p-6 text-primary-foreground">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">

                <Sparkles className="h-7 w-7" />

              </div>

              <div>

                <p className="text-sm opacity-90">
                  Founder Reward
                </p>

                <h3 className="text-2xl font-bold">
                  +{xp} XP
                </h3>

              </div>

            </div>

            <div className="rounded-full bg-white/15 px-4 py-2">

              <Star className="h-5 w-5" />

            </div>

          </div>

        </div>

        {/* Body */}

        <div className="space-y-5 p-6">

          <div>

            <p className="text-sm text-muted-foreground">
              Task Completed
            </p>

            <h3 className="mt-1 text-lg font-bold">
              {title}
            </h3>

          </div>

          {/* XP */}

          <div className="rounded-2xl border bg-primary/5 p-4">

            <div className="flex items-center gap-4">

              <TrendingUp className="h-8 w-8 text-primary" />

              <div>

                <p className="font-semibold">
                  Experience Earned
                </p>

                <p className="text-sm text-muted-foreground">
                  You gained{" "}
                  <span className="font-bold text-primary">
                    {xp} XP
                  </span>{" "}
                  for completing this milestone.
                </p>

              </div>

            </div>

          </div>

          {/* Streak */}

          {typeof streak === "number" && streak > 0 && (

            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-900 dark:bg-orange-950/20">

              <div className="flex items-center gap-4">

                <div className="rounded-full bg-orange-100 p-3 dark:bg-orange-900/40">

                  <Flame className="h-7 w-7 text-orange-500" />

                </div>

                <div>

                  <p className="font-semibold">
                    {streak} Day Streak
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Keep your momentum going by
                    completing another task tomorrow.
                  </p>

                </div>

              </div>

            </div>

          )}

          {/* Motivation */}

          <div className="rounded-2xl border bg-muted/40 p-4">

            <div className="flex items-center gap-4">

              <Trophy className="h-8 w-8 text-yellow-500" />

              <div>

                <p className="font-semibold">
                  You're Growing!
                </p>

                <p className="text-sm text-muted-foreground">
                  Every completed coach task
                  improves your Founder Score and
                  moves your startup closer to launch.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Timer */}

        <div className="h-1 overflow-hidden bg-muted">

          <div className="h-full w-full origin-left animate-[xpProgress_4s_linear_forwards] bg-primary" />

        </div>

      </div>

      <style jsx>{`
        @keyframes xpProgress {
          from {
            transform: scaleX(1);
          }

          to {
            transform: scaleX(0);
          }
        }
      `}</style>

    </div>
  );
}