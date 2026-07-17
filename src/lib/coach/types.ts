export type CoachPriority =
  | "high"
  | "medium"
  | "low";

export type CoachRecommendation = {
  id: string;

  title: string;

  priority: CoachPriority;

  score: number;

  impact: number;

  why: string;

  actions: string[];
};