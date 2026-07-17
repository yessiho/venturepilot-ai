export type NextAction = {
  id?: string;

  title: string;

  description: string;

  category: string;

  priority: "high" | "medium" | "low";

  impact: number;

  estimatedScore: number;

  reason: string;
};