import { Badge } from "@/components/ui/badge";

type Props = {
  priority:
    | "high"
    | "medium"
    | "low";
};

export default function CoachPriority({
  priority,
}: Props) {
  const color =
    priority === "high"
      ? "destructive"
      : priority === "medium"
      ? "secondary"
      : "outline";

  return (
    <Badge variant={color as any}>
      {priority.toUpperCase()}
    </Badge>
  );
}