import {
  BrainCircuit,
  Search,
  LineChart,
  Rocket,
  FileText,
  Presentation,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Idea Validation",
    description:
      "Know if your startup idea is worth building before spending months developing it.",
  },
  {
    icon: Search,
    title: "Market Research",
    description:
      "Instantly analyze industry trends, customer demand, and market opportunities.",
  },
  {
    icon: LineChart,
    title: "Financial Forecasts",
    description:
      "Generate realistic revenue projections, pricing strategies, and financial models.",
  },
  {
    icon: Rocket,
    title: "Go-To-Market",
    description:
      "Receive actionable launch plans and marketing strategies tailored to your business.",
  },
  {
    icon: FileText,
    title: "Landing Pages",
    description:
      "Generate persuasive landing page copy designed to convert visitors into customers.",
  },
  {
    icon: Presentation,
    title: "Pitch Decks",
    description:
      "Create investor-ready pitch decks in minutes using AI-generated content.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold">
            Everything You Need to Launch
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Your AI co-founder handles the research, planning, and strategy.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border bg-background p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <Icon className="mb-6 h-10 w-10 text-primary" />

                <h3 className="mb-4 text-2xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}