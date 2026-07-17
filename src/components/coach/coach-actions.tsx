import { CheckCircle2 } from "lucide-react";

type Props = {
  actions: string[];
};

export default function CoachActions({
  actions,
}: Props) {
  return (
    <div className="space-y-2">
      {actions.map((action) => (
        <div
          key={action}
          className="flex items-start gap-2"
        >
          <CheckCircle2 className="mt-1 h-4 w-4 text-green-500" />

          <p className="text-sm">
            {action}
          </p>
        </div>
      ))}
    </div>
  );
}