import Link from "next/link";
import {
  Plus,
  Sparkles,
  Presentation,
  Globe,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const actions = [
  {
    title: "New Project",
    description: "Start a new startup idea",
    icon: Plus,
    href: "/projects/new",
  },
  {
    title: "AI Analysis",
    description: "Run VenturePilot AI",
    icon: Sparkles,
    href: "/projects",
  },
  {
    title: "Pitch Deck",
    description: "Generate investor pitch",
    icon: Presentation,
    href: "/projects",
  },
  {
    title: "Landing Page",
    description: "Generate marketing page",
    icon: Globe,
    href: "/projects",
  },
];

export default function QuickActions() {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-semibold">
        Quick Actions
      </h2>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Card key={action.title}>
              <CardContent className="flex flex-col gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {action.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {action.description}
                  </p>
                </div>

                <Button asChild>
                  <Link href={action.href}>
                    Open
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}