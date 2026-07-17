import {
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import type {
  Recommendation,
} from "@/lib/recommendations";

type Props = {
  recommendations: Recommendation[];
};

function priorityVariant(
  priority: Recommendation["priority"]
) {
  switch (priority) {
    case "high":
      return "destructive";

    case "medium":
      return "secondary";

    default:
      return "outline";
  }
}

export default function RecommendationSummary({
  recommendations,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Recommendation Summary
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {recommendations.length === 0 ? (
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-600" />

            <p>
              🎉 Your startup looks healthy.
              No critical recommendations at
              the moment.
            </p>
          </div>
        ) : (
          recommendations.map(
            (recommendation) => (
              <div
                key={recommendation.id}
                className="rounded-xl border p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <AlertTriangle className="mt-1 h-5 w-5 text-yellow-500" />

                    <div>
                      <h4 className="font-semibold">
                        {recommendation.title}
                      </h4>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {
                          recommendation.description
                        }
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant={priorityVariant(
                      recommendation.priority
                    )}
                  >
                    {recommendation.priority}
                  </Badge>
                </div>
              </div>
            )
          )
        )}
      </CardContent>
    </Card>
  );
}