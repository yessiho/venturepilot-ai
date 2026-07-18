"use client";

import {
  Lightbulb,
  TrendingUp,
  Target,
  Rocket,
  DollarSign,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type Props = {
  onSelect: (message: string) => void;
};

const suggestions = [
  {
    icon: Target,
    title: "What should I work on next?",
    prompt:
      "What should I work on next to improve my startup?",
  },
  {
    icon: TrendingUp,
    title: "Improve my business score",
    prompt:
      "How can I improve my business score?",
  },
  {
    icon: DollarSign,
    title: "Investor readiness",
    prompt:
      "How can I become more attractive to investors?",
  },
  {
    icon: Rocket,
    title: "Growth strategy",
    prompt:
      "Suggest the best growth strategy for my startup.",
  },
  {
    icon: Users,
    title: "Find customers",
    prompt:
      "How can I acquire my first customers?",
  },
  {
    icon: Lightbulb,
    title: "Business model",
    prompt:
      "How can I improve my business model?",
  },
];

export default function CopilotSuggestions({
  onSelect,
}: Props) {
  return (
    <div className="space-y-4">

      <div>

        <h3 className="font-semibold">
          Suggested Questions
        </h3>

        <p className="text-sm text-muted-foreground">
          Click one to start chatting with
          VenturePilot AI.
        </p>

      </div>

      <div className="grid gap-3 md:grid-cols-2">

        {suggestions.map((item) => {
          const Icon = item.icon;

          return (
            <Button
              key={item.title}
              type="button"
              variant="outline"
              className="h-auto justify-start rounded-xl p-4 text-left"
              onClick={() =>
                onSelect(item.prompt)
              }
            >
              <div className="mr-3 rounded-lg bg-primary/10 p-2">
                <Icon className="h-5 w-5 text-primary" />
              </div>

              <div className="flex flex-col items-start">

                <span className="font-medium">
                  {item.title}
                </span>

                <span className="text-xs text-muted-foreground">
                  {item.prompt}
                </span>

              </div>
            </Button>
          );
        })}

      </div>

    </div>
  );
}