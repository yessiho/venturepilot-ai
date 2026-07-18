import type {
  BusinessAnalysis,
  Recommendation,
} from "@/lib/recommendations";

type CoachTask = {
  completed: boolean;
};

export interface StartupPrediction {
  currentScore: number;

  predictedScore: number;

  improvement: number;

  confidence: number;

  summary: string;
}

export function generatePrediction(
  analysis: BusinessAnalysis,
  recommendations: Recommendation[],
  coachTasks: CoachTask[]
): StartupPrediction {
  const remainingTasks =
    coachTasks.filter(
      (task) => !task.completed
    ).length;

  const recommendationBonus =
    recommendations.length * 2;

  const taskBonus =
    remainingTasks * 3;

  const improvement = Math.min(
    20,
    recommendationBonus + taskBonus
  );

  const predictedScore = Math.min(
    100,
    analysis.overallScore + improvement
  );

  let confidence = 95;

  if (analysis.market < 70) {
    confidence -= 10;
  }

  if (analysis.problem < 70) {
    confidence -= 10;
  }

  if (analysis.solution < 70) {
    confidence -= 10;
  }

  if (analysis.competition < 70) {
    confidence -= 5;
  }

  if (analysis.businessModel < 70) {
    confidence -= 10;
  }

  if (analysis.investor < 70) {
    confidence -= 10;
  }

  confidence = Math.max(50, confidence);

  let summary: string;

  if (predictedScore >= 90) {
    summary =
      "Excellent growth potential. Completing the remaining recommendations should position the startup for strong investor confidence.";
  } else if (predictedScore >= 80) {
    summary =
      "Strong growth potential. The startup is moving toward a scalable and investment-ready business.";
  } else if (predictedScore >= 70) {
    summary =
      "Good progress is expected. Continued execution of coach tasks and recommendations will strengthen the business.";
  } else {
    summary =
      "The startup is still in an early growth phase. Focus on validating the market, refining the product, and completing high-priority tasks.";
  }

  return {
    currentScore:
      analysis.overallScore,

    predictedScore,

    improvement,

    confidence,

    summary,
  };
}