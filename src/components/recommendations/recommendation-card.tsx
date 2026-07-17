import {
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

type Props = {
  score: number;
  recommendations: string[];
};

export default function RecommendationCard({
  score,
  recommendations,
}: Props) {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>
            AI Recommendations
          </CardTitle>

          <Badge className="px-3 py-1 text-base">
            Score: {score}/100
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {recommendations.length === 0 ? (
          <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
            <CheckCircle2 className="h-5 w-5 text-green-600" />

            <div>
              <p className="font-medium text-green-700">
                Excellent!
              </p>

              <p className="text-sm text-green-600">
                Your startup looks well prepared.
                No major recommendations at this
                stage.
              </p>
            </div>
          </div>
        ) : (
          recommendations.map(
            (recommendation, index) => (
              <div
                key={`${recommendation}-${index}`}
                className="flex gap-4 rounded-lg border p-4"
              >
                <Lightbulb className="mt-1 h-5 w-5 text-yellow-500" />

                <div className="flex-1">
                  <p className="font-medium">
                    {recommendation}
                  </p>
                </div>
              </div>
            )
          )
        )}
      </CardContent>
    </Card>
  );
}