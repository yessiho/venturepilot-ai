import type {
  BusinessAnalysis,
  Recommendation,
} from "@/lib/recommendations";

type CoachTask = {
  title: string;
  description?: string | null;
  priority?: string | null;
  completed: boolean;
};

export interface RoadmapWeek {
  title: string;
  goal: string;
  tasks: string[];
}

export interface StartupRoadmap {
  weeks: RoadmapWeek[];
}

export function generateRoadmap(
  analysis: BusinessAnalysis,
  coachTasks: CoachTask[]
): StartupRoadmap {
  const pendingTasks =
    coachTasks.filter(
      (task) => !task.completed
    );

  const highPriority =
    pendingTasks.filter(
      (task) => task.priority === "high"
    );

  const mediumPriority =
    pendingTasks.filter(
      (task) => task.priority === "medium"
    );

  const lowPriority =
    pendingTasks.filter(
      (task) => task.priority === "low"
    );

  return {
    weeks: [
      {
        title: "Week 1",
        goal:
          "Validate your startup fundamentals.",
        tasks: [
          ...highPriority
            .slice(0, 2)
            .map((task) => task.title),

          ...(analysis.problem < 70
            ? [
                "Interview at least 10 potential customers.",
              ]
            : []),

          ...(analysis.market < 70
            ? [
                "Research target market size and competitors.",
              ]
            : []),
        ],
      },

      {
        title: "Week 2",
        goal:
          "Strengthen your product strategy.",
        tasks: [
          ...highPriority
            .slice(2, 4)
            .map((task) => task.title),

          ...(analysis.solution < 70
            ? [
                "Improve product differentiation.",
              ]
            : []),

          ...(analysis.businessModel < 70
            ? [
                "Refine your revenue model.",
              ]
            : []),
        ],
      },

      {
        title: "Week 3",
        goal:
          "Prepare for growth.",
        tasks: [
          ...mediumPriority
            .slice(0, 3)
            .map((task) => task.title),

          ...(analysis.competition < 70
            ? [
                "Create a competitive analysis matrix.",
              ]
            : []),

          "Define measurable KPIs.",
        ],
      },

      {
        title: "Week 4",
        goal:
          "Become investor ready.",
        tasks: [
          ...lowPriority
            .slice(0, 2)
            .map((task) => task.title),

          ...(analysis.investor < 70
            ? [
                "Improve pitch deck and fundraising metrics.",
              ]
            : []),

          "Review overall startup progress.",
        ],
      },
    ],
  };
}