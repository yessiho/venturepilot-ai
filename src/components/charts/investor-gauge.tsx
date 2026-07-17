import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  score: number;
};

export default function InvestorGauge({
  score,
}: Props) {
  function getStatus() {
    if (score >= 90)
      return "Investor Ready";

    if (score >= 75)
      return "Almost Ready";

    if (score >= 60)
      return "Developing";

    return "Early Stage";
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Investor Readiness
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="h-4 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-primary rounded-full"
            style={{
              width: `${score}%`,
            }}
          />
        </div>

        <div className="text-center">
          <div className="text-5xl font-bold">
            {score}%
          </div>

          <p className="text-muted-foreground">
            {getStatus()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}