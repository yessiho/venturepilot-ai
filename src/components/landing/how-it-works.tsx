import {
  ArrowDown,
  Brain,
  Search,
  BarChart3,
  DollarSign,
  Presentation,
  Rocket,
} from "lucide-react";

const workflow = [
  {
    icon: Brain,
    title: "Idea Validation",
    description: "Analyze your startup idea for feasibility and market demand.",
  },
  {
    icon: Search,
    title: "Market Research",
    description: "Identify customers, trends, and market opportunities.",
  },
  {
    icon: BarChart3,
    title: "Competitor Analysis",
    description: "Understand competitors and uncover your advantage.",
  },
  {
    icon: DollarSign,
    title: "Financial Planning",
    description: "Generate pricing strategies and revenue projections.",
  },
  {
    icon: Presentation,
    title: "Pitch Deck",
    description: "Create investor-ready presentations in minutes.",
  },
  {
    icon: Rocket,
    title: "Launch Strategy",
    description: "Receive a complete go-to-market plan powered by AI.",
  },
];

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="py-24 bg-muted/20"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center mb-16">
          <p className="text-primary font-semibold uppercase tracking-widest">
            AI Workflow
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Your Startup Journey
          </h2>

          <p className="mt-6 text-muted-foreground max-w-3xl mx-auto">
            VenturePilot AI coordinates specialized AI agents that work together
            like an experienced founding team.
          </p>
        </div>

        <div className="space-y-6">

          {workflow.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title}>

                <div className="rounded-3xl border bg-background p-8 shadow-sm">

                  <div className="flex gap-6">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon size={30} />
                    </div>

                    <div className="flex-1">

                      <p className="text-sm font-semibold text-primary">
                        STEP {index + 1}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-muted-foreground leading-7">
                        {step.description}
                      </p>

                    </div>

                  </div>

                </div>

                {index < workflow.length - 1 && (
                  <div className="flex justify-center py-4">
                    <ArrowDown className="text-muted-foreground" />
                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}