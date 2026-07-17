import {
  Card,
  CardContent,
} from "@/components/ui/card";

type Props = {
  title: string;
  score: number;
};

function getColor(score: number) {
  if (score >= 90) return "text-green-600";
  if (score >= 75) return "text-blue-600";
  if (score >= 60) return "text-yellow-600";
  if (score >= 40) return "text-orange-600";
  return "text-red-600";
}

function getStatus(score: number) {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 40) return "Needs Work";
  return "Critical";
}

export default function ScoreCard({
  title,
  score,
}: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-8">
        <p className="text-sm text-muted-foreground">
          {title}
        </p>

        <h2
          className={`mt-2 text-4xl font-bold ${getColor(
            score
          )}`}
        >
          {score}
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          {getStatus(score)}
        </p>
      </CardContent>
    </Card>
  );
}