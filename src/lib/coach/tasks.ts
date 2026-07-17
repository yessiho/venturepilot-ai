export type CoachPriority =
  | "high"
  | "medium"
  | "low";

export type CoachTask = {
  title: string;
  description: string;
  category: string;
  priority: CoachPriority;
};

export function generateCoachTasks(
  project: any
): CoachTask[] {
  return [
    {
      title: "Define your Ideal Customer Profile",
      description:
        "Identify your ideal customer by defining their demographics, pain points, goals, and buying behavior.",
      category: "Market",
      priority: "high",
    },

    {
      title: "Interview 10 potential customers",
      description:
        "Conduct interviews to validate whether the problem truly exists and understand customer needs.",
      category: "Market",
      priority: "high",
    },

    {
      title: "Estimate TAM, SAM and SOM",
      description:
        "Calculate your Total, Serviceable, and Obtainable Market to measure market opportunity.",
      category: "Market",
      priority: "medium",
    },

    {
      title: "Validate the customer problem",
      description:
        "Collect evidence that the problem is frequent, painful, and worth solving.",
      category: "Problem",
      priority: "high",
    },

    {
      title: "Collect customer feedback",
      description:
        "Gather structured feedback from early users to improve your product and positioning.",
      category: "Problem",
      priority: "medium",
    },

    {
      title: "Research five competitors",
      description:
        "Study existing competitors, identify their strengths, weaknesses, pricing, and positioning.",
      category: "Competition",
      priority: "high",
    },

    {
      title: "Compare competitor pricing",
      description:
        "Analyze pricing models to identify competitive advantages and opportunities.",
      category: "Competition",
      priority: "medium",
    },

    {
      title: "Create an MVP roadmap",
      description:
        "Define the minimum features required to validate your startup idea quickly.",
      category: "Solution",
      priority: "high",
    },

    {
      title: "Define your revenue model",
      description:
        "Determine exactly how your startup will generate sustainable revenue.",
      category: "Business Model",
      priority: "high",
    },

    {
      title: "Estimate customer acquisition cost",
      description:
        "Estimate the average cost of acquiring a paying customer through your marketing channels.",
      category: "Business Model",
      priority: "medium",
    },

    {
      title: "Prepare a pitch deck",
      description:
        "Create an investor-ready presentation covering your vision, market, traction, business model, and team.",
      category: "Investor",
      priority: "high",
    },

    {
      title: "Prepare financial projections",
      description:
        "Develop realistic revenue, expense, cash flow, and profitability projections for the next 3–5 years.",
      category: "Investor",
      priority: "medium",
    },
  ];
}