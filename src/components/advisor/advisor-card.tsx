import {
  BrainCircuit,
  Sparkles,
  Trophy,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import NextAction from "./next-action";

import type { NextAction as Action } from "@/lib/advisor";

type Props = {
  action: Action | null;
};

export default function AdvisorCard({
  action,
}: Props) {
  if (!action) {
    return (
      <Card className="overflow-hidden border-green-200 bg-gradient-to-r from-green-50 via-emerald-50 to-green-100 shadow-sm">
        <CardContent className="p-8">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-green-100 p-4">
              <Trophy className="h-8 w-8 text-green-600" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-green-700">
                Startup Milestone Achieved 🎉
              </h2>

              <p className="mt-2 text-muted-foreground">
                Amazing work! You've completed every AI
                recommendation.
              </p>

              <Badge className="mt-4 bg-green-600 text-white">
                Founder Ready
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-0 bg-gradient-to-br from-primary/5 via-background to-primary/10 shadow-lg transition-all duration-300 hover:shadow-xl">
      <CardContent className="p-0">
        {/* Header */}

        <div className="border-b bg-gradient-to-r from-primary to-indigo-600 px-8 py-6 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/20 p-3 backdrop-blur">
                  <BrainCircuit className="h-7 w-7" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold">
                    AI Founder Advisor
                  </h2>

                  <p className="text-sm text-primary-foreground/80">
                    Personalized guidance based on your
                    startup's current health.
                  </p>
                </div>
              </div>
            </div>

            <Badge className="border-white/30 bg-white/20 px-4 py-2 text-white backdrop-blur">
              <Sparkles className="mr-2 h-4 w-4" />
              Highest Impact
            </Badge>
          </div>
        </div>

        {/* Content */}

        <div className="space-y-6 p-8">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Next Recommended Action
            </p>

            <h3 className="text-3xl font-bold">
              {action.title}
            </h3>
          </div>

          <Separator />

          <NextAction action={action} />
        </div>
      </CardContent>
    </Card>
  );
}