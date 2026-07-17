"use client";

import {
  Award,
  Lock,
  Flame,
  Rocket,
  Target,
  Trophy,
  Gem,
  Star,
  Medal,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

type FounderBadge = {
  id: string;
  name: string;
  description: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlocked: boolean;
  earnedAt?: string | null;
};

type Props = {
  badges: FounderBadge[];
};

function rarityStyles(
  rarity: FounderBadge["rarity"]
) {
  switch (rarity) {
    case "legendary":
      return {
        border:
          "border-yellow-300",
        bg:
          "bg-gradient-to-br from-yellow-50 to-amber-100 dark:from-yellow-950/30 dark:to-yellow-900/20",
        badge:
          "bg-yellow-500 hover:bg-yellow-600",
        icon:
          "text-yellow-500",
      };

    case "epic":
      return {
        border:
          "border-purple-300",
        bg:
          "bg-gradient-to-br from-purple-50 to-fuchsia-100 dark:from-purple-950/30 dark:to-purple-900/20",
        badge:
          "bg-purple-600 hover:bg-purple-700",
        icon:
          "text-purple-500",
      };

    case "rare":
      return {
        border:
          "border-blue-300",
        bg:
          "bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-blue-950/30 dark:to-blue-900/20",
        badge:
          "bg-blue-600 hover:bg-blue-700",
        icon:
          "text-blue-500",
      };

    default:
      return {
        border:
          "border-green-300",
        bg:
          "bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950/30 dark:to-green-900/20",
        badge:
          "bg-green-600 hover:bg-green-700",
        icon:
          "text-green-600",
      };
  }
}

function getIcon(name: string) {
  if (name.includes("Streak"))
    return Flame;

  if (name.includes("Launch"))
    return Rocket;

  if (name.includes("Investor"))
    return Trophy;

  if (name.includes("Market"))
    return Target;

  if (name.includes("Founder"))
    return Gem;

  if (name.includes("Master"))
    return Medal;

  return Award;
}

export default function BadgeGrid({
  badges,
}: Props) {
  const unlocked =
    badges.filter(
      (badge) => badge.unlocked
    ).length;

  const percentage =
    badges.length === 0
      ? 0
      : Math.round(
          (unlocked / badges.length) * 100
        );

  return (
    <Card className="shadow-sm">

      <CardHeader className="space-y-5">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <CardTitle className="flex items-center gap-2 text-2xl">

              <Trophy className="h-7 w-7 text-yellow-500" />

              Founder Achievements

            </CardTitle>

            <p className="mt-2 text-sm text-muted-foreground">
              Unlock badges as you build,
              validate and grow your startup.
            </p>

          </div>

          <div className="rounded-2xl bg-primary/10 px-6 py-4 text-center">

            <div className="text-3xl font-bold">
              {unlocked}/{badges.length}
            </div>

            <div className="text-xs text-muted-foreground">
              Achievements
            </div>

          </div>

        </div>

        <div className="rounded-xl border bg-muted/30 p-5">

          <div className="flex items-center gap-3">

            <Star className="h-6 w-6 text-yellow-500" />

            <div>

              <p className="font-semibold">
                Achievement Progress
              </p>

              <p className="text-sm text-muted-foreground">
                You've unlocked{" "}
                <strong>{percentage}%</strong> of
                all founder achievements.
              </p>

            </div>

          </div>

        </div>

      </CardHeader>

      <CardContent>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {badges.map((badge) => {

            const Icon =
              getIcon(badge.name);

            const style =
              rarityStyles(
                badge.rarity
              );

            return (

              <div
                key={badge.id}
                className={`group rounded-2xl border p-6 transition-all duration-300 ${
                  badge.unlocked
                    ? `${style.border} ${style.bg} hover:-translate-y-2 hover:shadow-xl`
                    : "border-dashed bg-muted/30 opacity-70"
                }`}
              >

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full transition ${
                      badge.unlocked
                        ? "bg-white shadow-md dark:bg-background"
                        : "bg-muted"
                    }`}
                  >

                    {badge.unlocked ? (
                      <Icon
                        className={`h-8 w-8 ${style.icon}`}
                      />
                    ) : (
                      <Lock className="h-8 w-8 text-muted-foreground" />
                    )}

                  </div>

                  <Badge
                    variant={
                      badge.unlocked
                        ? "default"
                        : "secondary"
                    }
                    className={
                      badge.unlocked
                        ? style.badge
                        : ""
                    }
                  >
                    {badge.rarity}
                  </Badge>

                </div>

                <div className="mt-6">

                  <h3 className="text-lg font-bold">
                    {badge.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {badge.description}
                  </p>

                </div>

                <div className="mt-6 border-t pt-4">

                  {badge.unlocked ? (

                    <div>

                      <p className="font-medium text-green-600">
                        ✅ Achievement Unlocked
                      </p>

                      {badge.earnedAt && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Earned on{" "}
                          {new Date(
                            badge.earnedAt
                          ).toLocaleDateString()}
                        </p>
                      )}

                    </div>

                  ) : (

                    <div>

                      <p className="font-medium text-muted-foreground">
                        🔒 Locked
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Complete more startup
                        milestones to unlock.
                      </p>

                    </div>

                  )}

                </div>

              </div>

            );
          })}

        </div>

      </CardContent>

    </Card>
  );
}