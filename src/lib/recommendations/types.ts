export type RecommendationPriority =
  | "high"
  | "medium"
  | "low";

export interface Recommendation {
  id: string;

  title: string;

  description: string;

  priority: RecommendationPriority;

  /**
   * Estimated score improvement.
   */
  impact: number;

  /**
   * Startup category.
   */
  category:
    | "market"
    | "problem"
    | "solution"
    | "competition"
    | "business-model"
    | "investor";

  /**
   * AI prompt starter.
   */
  aiPrompt: string;
}

export interface RecommendationResult {
  score: number;

  recommendations: Recommendation[];
}

export interface BusinessAnalysis {
  overallScore: number;

  market: number;

  problem: number;

  solution: number;

  competition: number;

  investor: number;

  businessModel: number;

  recommendations: Recommendation[];
}