type Props = {
  label: string;
  score: number;
};

function getColor(score: number) {
  if (score >= 90) return "bg-green-500";
  if (score >= 75) return "bg-blue-500";
  if (score >= 60) return "bg-yellow-500";
  if (score >= 40) return "bg-orange-500";
  return "bg-red-500";
}

export default function ScoreProgress({
  label,
  score,
}: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {label}
        </span>

        <span className="text-sm font-semibold">
          {score}/100
        </span>
      </div>

      <div className="h-3 rounded-full bg-muted">
        <div
          className={`h-3 rounded-full ${getColor(
            score
          )}`}
          style={{
            width: `${score}%`,
          }}
        />
      </div>
    </div>
  );
}