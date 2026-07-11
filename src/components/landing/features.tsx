import { BadgeCheck, Brain, Briefcase, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Brain,
    title: "15+",
    subtitle: "AI Agents",
  },
  {
    icon: TrendingUp,
    title: "20+",
    subtitle: "Business Reports",
  },
  {
    icon: Briefcase,
    title: "100%",
    subtitle: "Startup Focused",
  },
  {
    icon: BadgeCheck,
    title: "24/7",
    subtitle: "AI Co-Founder",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="border-y bg-muted/30 py-16"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="mb-10 text-center text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Built for Modern Entrepreneurs
        </p>

        <div className="grid gap-6 md:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border bg-background p-8 text-center transition hover:shadow-lg"
              >
                <Icon className="mx-auto mb-4 h-8 w-8 text-primary" />

                <h3 className="text-4xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-2 text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}