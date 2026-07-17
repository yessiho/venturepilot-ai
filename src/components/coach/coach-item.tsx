import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import CoachPriority from "./coach-priority";
import CoachActions from "./coach-actions";

import type {
  CoachRecommendation,
} from "@/lib/coach";

type Props = {
  item: CoachRecommendation;
};

export default function CoachItem({
  item,
}: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">
          {item.title}
        </CardTitle>

        <CoachPriority
          priority={item.priority}
        />
      </CardHeader>

      <CardContent className="space-y-5">
        <div>
          <p className="text-sm text-muted-foreground">
            Current Score
          </p>

          <p className="text-3xl font-bold">
            {item.score}%
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-1">
            Why?
          </h4>

          <p className="text-sm text-muted-foreground">
            {item.why}
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">
            Recommended Actions
          </h4>

          <CoachActions
            actions={item.actions}
          />
        </div>

        <div className="rounded-lg bg-muted p-3">
          <p className="text-sm">
            Expected Improvement
          </p>

          <p className="text-xl font-bold text-primary">
            +{item.impact} points
          </p>
        </div>
      </CardContent>
    </Card>
  );
}