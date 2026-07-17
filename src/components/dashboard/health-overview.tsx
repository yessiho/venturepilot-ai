import { TrendingUp } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

type Props = {
  overall: number;
};

function getStatus(score: number) {
  if (score >= 90)
    return {
      label: "Excellent",
      color:
        "bg-green-100 text-green-700 border-green-200",
    };

  if (score >= 75)
    return {
      label: "Strong",
      color:
        "bg-blue-100 text-blue-700 border-blue-200",
    };

  if (score >= 60)
    return {
      label: "Good",
      color:
        "bg-yellow-100 text-yellow-700 border-yellow-200",
    };

  if (score >= 40)
    return {
      label: "Needs Work",
      color:
        "bg-orange-100 text-orange-700 border-orange-200",
    };

  return {
    label: "Critical",
    color:
      "bg-red-100 text-red-700 border-red-200",
  };
}

export default function HealthOverview({
  overall,
}: Props) {
  const status = getStatus(overall);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Startup Health
          </CardTitle>

          <Badge
            className={status.color}
            variant="outline"
          >
            {status.label}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-6xl font-bold text-primary">
              {overall}
            </p>

            <p className="text-muted-foreground">
              Overall Score
            </p>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{
                width: `${overall}%`,
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}