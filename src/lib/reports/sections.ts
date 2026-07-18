import type {
  BusinessAnalysis,
  Recommendation,
} from "@/lib/recommendations";

import {
  generateExecutiveSummary,
} from "./executive-summary";

import {
  generateScoreSummary,
  type ScoreSummary,
} from "./score-summary";

import {
  generateMarketAnalysis,
} from "./market-analysis";

import {
  generateSWOT,
  type SWOTAnalysis,
} from "./swot";

import {
  generateRiskAnalysis,
} from "./risk-analysis";

import {
  generateRoadmap,
  type StartupRoadmap,
} from "./roadmap";

import {
  generateInvestorReadiness,
  type InvestorReadiness,
} from "./investor";

import {
  generatePrediction,
  type StartupPrediction,
} from "./prediction";

import {
  generateFounderAnalysis,
} from "./founder-analysis";

import {
  generateConclusion,
} from "./conclusion";

type Project = {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage?: string | null;
  target_market?: string | null;
};

type Founder = {
  name: string;
  level: number;
  title: string;
};

type CoachTask = {
  title: string;
  description?: string | null;
  priority?: string | null;
  completed: boolean;
};

export interface ReportSections {
  executiveSummary: string;

  scoreSummary: ScoreSummary;

  marketAnalysis: string;

  swot: SWOTAnalysis;

  riskAnalysis: string;

  roadmap: StartupRoadmap;

  investor: InvestorReadiness;

  prediction: StartupPrediction;

  founderAnalysis: string;

  conclusion: string;
}

export function generateReportSections({
  project,
  founder,
  analysis,
  recommendations,
  coachTasks,
}: {
  project: Project;
  founder: Founder;
  analysis: BusinessAnalysis;
  recommendations: Recommendation[];
  coachTasks: CoachTask[];
}): ReportSections {
  return {
    executiveSummary:
      generateExecutiveSummary(
        project,
        founder,
        analysis
      ),

    scoreSummary:
      generateScoreSummary(
        analysis
      ),

    marketAnalysis:
      generateMarketAnalysis(
        project,
        analysis
      ),

    swot: generateSWOT(
      analysis
    ),

    riskAnalysis:
      generateRiskAnalysis(
        analysis
      ),

    roadmap:
      generateRoadmap(
        analysis,
        coachTasks
      ),

    investor:
      generateInvestorReadiness(
        analysis
      ),

    prediction:
      generatePrediction(
        analysis,
        recommendations,
        coachTasks
      ),

    founderAnalysis:
      generateFounderAnalysis(
        founder
      ),

    conclusion:
      generateConclusion(
        founder,
        analysis
      ),
  };
}