import type {
  BusinessAnalysis,
} from "@/lib/recommendations";

import HealthOverview from "./health-overview";
import ScoreCard from "./score-card";
import ScoreProgress from "./score-progress";
import RecommendationSummary from "./recommendation-summary";

import StartupGrade from "@/components/charts/startup-grade";
import InvestorGauge from "@/components/charts/investor-gauge";
import StartupRadarChart from "@/components/charts/radar-chart";
import ScoreHistory from "@/components/charts/score-history";

type Props = {
  analysis: BusinessAnalysis;
};

export default function StartupHealth({
  analysis,
}: Props) {
  return (
    <div className="space-y-8">
      {/* Overall Health */}

      <HealthOverview
        overall={analysis.overallScore}
      />

      {/* Executive Summary */}

      <div className="grid gap-6 lg:grid-cols-2">
        <StartupGrade
          score={analysis.overallScore}
        />

        <InvestorGauge
          score={analysis.investor}
        />
      </div>

      {/* Radar Chart */}

      <StartupRadarChart
        market={analysis.market}
        problem={analysis.problem}
        solution={analysis.solution}
        competition={analysis.competition}
        businessModel={
          analysis.businessModel
        }
        investor={analysis.investor}
      />

      {/* Score Cards */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <ScoreCard
          title="Market"
          score={analysis.market}
        />

        <ScoreCard
          title="Problem"
          score={analysis.problem}
        />

        <ScoreCard
          title="Solution"
          score={analysis.solution}
        />

        <ScoreCard
          title="Competition"
          score={analysis.competition}
        />

        <ScoreCard
          title="Business Model"
          score={
            analysis.businessModel
          }
        />

        <ScoreCard
          title="Investor Readiness"
          score={analysis.investor}
        />
      </div>

      {/* Progress + Recommendations */}

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <ScoreProgress
            label="Market Opportunity"
            score={analysis.market}
          />

          <ScoreProgress
            label="Problem Validation"
            score={analysis.problem}
          />

          <ScoreProgress
            label="Solution Quality"
            score={analysis.solution}
          />

          <ScoreProgress
            label="Competition"
            score={analysis.competition}
          />

          <ScoreProgress
            label="Business Model"
            score={
              analysis.businessModel
            }
          />

          <ScoreProgress
            label="Investor Readiness"
            score={analysis.investor}
          />
        </div>

        <RecommendationSummary
          recommendations={
            analysis.recommendations
          }
        />
      </div>

      {/* Growth Trend */}

      <ScoreHistory />
    </div>
  );
}