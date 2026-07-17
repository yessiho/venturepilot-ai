import { Badge } from "@/components/ui/badge";

type Props = {
  priority: "high" | "medium" | "low";
};

export default function PriorityBadge({
  priority,
}: Props) {
  const colors = {
    high: "bg-red-500 hover:bg-red-500",

    medium:
      "bg-yellow-500 hover:bg-yellow-500",

    low: "bg-green-600 hover:bg-green-600",
  };

  return (
    <Badge
      className={`${colors[priority]} text-white`}
    >
      {priority.toUpperCase()}
    </Badge>
  );
}