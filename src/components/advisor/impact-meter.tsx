import { Progress } from "@/components/ui/progress";

type Props = {
  impact: number;
};

export default function ImpactMeter({
  impact,
}: Props) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span>Expected Impact</span>

        <span>{impact}/10</span>
      </div>

      <Progress value={impact * 10} />
    </div>
  );
}