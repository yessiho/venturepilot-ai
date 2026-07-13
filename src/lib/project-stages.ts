import {
  Lightbulb,
  Rocket,
  FlaskConical,
  TrendingUp,
  Building2,
  HelpCircle,
} from "lucide-react";

export const PROJECT_STAGES = {
  Idea: {
    label: "Idea",
    color: "#f59e0b",
    icon: Lightbulb,
  },

  MVP: {
    label: "MVP",
    color: "#3b82f6",
    icon: Rocket,
  },

  Beta: {
    label: "Beta",
    color: "#8b5cf6",
    icon: FlaskConical,
  },

  Growth: {
    label: "Growth",
    color: "#22c55e",
    icon: TrendingUp,
  },

  Scaling: {
    label: "Scaling",
    color: "#ef4444",
    icon: Building2,
  },

  Unknown: {
    label: "Unknown",
    color: "#94a3b8",
    icon: HelpCircle,
  },
} as const;

export function getStage(stage?: string) {
  return (
    PROJECT_STAGES[
      stage as keyof typeof PROJECT_STAGES
    ] ?? PROJECT_STAGES.Unknown
  );
}