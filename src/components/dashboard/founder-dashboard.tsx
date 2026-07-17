"use client";

import DashboardHero from "./dashboard-hero";
import DashboardStats from "./dashboard-stats";
import TodayMission from "./today-mission";
import DashboardRoadmap from "./dashboard-roadmap";
import ActivityFeed from "./activity-feed";

type Activity = {
  id: string;
  type:
    | "task"
    | "level"
    | "report"
    | "launch";
  title: string;
  description: string;
  createdAt: string;
};

type Mission = {
  title: string;
  description: string;
  reason: string;
  priority: "high" | "medium" | "low";
  estimatedScore: number;
};

type Props = {
  projectId: string;

  projectName: string;

  businessScore: number;

  founder: {
    xp: number;
    level: number;
    streak: number;
    title: string;
  };

  completedTasks: number;

  totalTasks: number;

  reports: number;

  mission: Mission | null;

  activities: Activity[];
};

export default function FounderDashboard({
  projectId,
  projectName,
  businessScore,
  founder,
  completedTasks,
  totalTasks,
  reports,
  mission,
  activities,
}: Props) {
  return (
    <div className="space-y-8">

      <DashboardHero
        projectName={projectName}
        score={businessScore}
        level={founder.level}
        xp={founder.xp}
        title={founder.title}
        mission={
          mission?.title ??
          "Complete your next coach task"
        }
      />

      <DashboardStats
        businessScore={businessScore}
        level={founder.level}
        xp={founder.xp}
        completedTasks={completedTasks}
        totalTasks={totalTasks}
        streak={founder.streak}
        reports={reports}
      />

      {mission && (
        <TodayMission
          projectId={projectId}
          title={mission.title}
          description={mission.description}
          reason={mission.reason}
          priority={mission.priority}
          estimatedXP={100}
          estimatedScore={
            mission.estimatedScore
          }
        />
      )}

      <DashboardRoadmap
        score={businessScore}
      />

      <ActivityFeed
        activities={activities}
      />

    </div>
  );
}