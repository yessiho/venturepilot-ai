import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  score: number;
};

function getGrade(score: number) {
  if (score >= 95) return "A+";
  if (score >= 90) return "A";
  if (score >= 85) return "A-";
  if (score >= 80) return "B+";
  if (score >= 75) return "B";
  if (score >= 70) return "C+";
  if (score >= 60) return "C";
  if (score >= 50) return "D";

  return "F";
}

function getMessage(score: number) {
  if (score >= 90) return "Excellent Startup";
  if (score >= 80) return "Very Promising";
  if (score >= 70) return "Good Potential";
  if (score >= 60) return "Needs Improvement";

  return "High Risk";
}

export default function StartupGrade({
  score,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Startup Grade
        </CardTitle>
      </CardHeader>

      <CardContent className="text-center space-y-3">
        <div className="text-7xl font-bold text-primary">
          {getGrade(score)}
        </div>

        <p className="text-muted-foreground">
          {getMessage(score)}
        </p>
      </CardContent>
    </Card>
  );
}