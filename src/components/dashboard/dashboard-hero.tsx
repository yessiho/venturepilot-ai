"use client";

import Link from "next/link";
import {
  ArrowRight,
  Rocket,
  Sparkles,
  Trophy,
  Target,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Props = {
  projectName: string;
  score: number;
  level: number;
  xp: number;
  title: string;
  mission: string;
};

export default function DashboardHero({
  projectName,
  score,
  level,
  xp,
  title,
  mission,
}: Props) {
  return (
    <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary via-primary/90 to-indigo-700 text-white shadow-xl">

      {/* Background */}

      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />

      <div className="relative p-8 lg:p-10">

        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

          {/* Left */}

          <div className="max-w-2xl">

            <Badge className="mb-4 bg-white/20 text-white hover:bg-white/20">
              <Rocket className="mr-2 h-4 w-4" />
              Founder Dashboard
            </Badge>

            <h1 className="text-4xl font-black tracking-tight lg:text-5xl">
              {projectName}
            </h1>

            <p className="mt-4 max-w-xl text-lg text-white/90">
              Welcome back. Continue building your startup and
              improve your business with AI-powered coaching.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <Button
                asChild
                size="lg"
                variant="secondary"
              >
                <Link href="#">
                  <Target className="mr-2 h-5 w-5" />
                  Continue Mission
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:bg-white/20"
              >
                <Link href="#">
                  Generate Report
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

            </div>

          </div>

          {/* Right */}

          <div className="grid w-full gap-4 sm:grid-cols-2 lg:w-[380px]">

            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

              <div className="flex items-center gap-2">

                <Sparkles className="h-5 w-5" />

                <span className="text-sm text-white/80">
                  Startup Score
                </span>

              </div>

              <div className="mt-3 text-5xl font-black">
                {score}
              </div>

              <p className="mt-1 text-sm text-white/70">
                AI Readiness Score
              </p>

            </div>

            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

              <div className="flex items-center gap-2">

                <Trophy className="h-5 w-5" />

                <span className="text-sm text-white/80">
                  Founder Level
                </span>

              </div>

              <div className="mt-3 text-4xl font-black">
                {level}
              </div>

              <p className="mt-1 text-sm text-white/70">
                {title}
              </p>

            </div>

            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur sm:col-span-2">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-white/80">
                    Total XP
                  </p>

                  <p className="mt-2 text-4xl font-black">
                    {xp.toLocaleString()}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-sm text-white/80">
                    Today's Mission
                  </p>

                  <p className="mt-2 max-w-[180px] font-semibold">
                    {mission}
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}