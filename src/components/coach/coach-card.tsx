import CoachItem from "./coach-item";

import type {
  CoachRecommendation,
} from "@/lib/coach";

type Props = {
  items: CoachRecommendation[];
};

export default function CoachCard({
  items,
}: Props) {
  if (!items.length) {
    return (
      <div className="rounded-lg border p-8 text-center">
        <h2 className="text-2xl font-bold">
          🎉 Excellent!
        </h2>

        <p className="mt-2 text-muted-foreground">
          Your startup is performing well. No
          major recommendations at this time.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          AI Startup Coach
        </h2>

        <p className="text-muted-foreground">
          Personalized recommendations to improve
          your startup.
        </p>
      </div>

      <div className="grid gap-6">
        {items.map((item) => (
          <CoachItem
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}