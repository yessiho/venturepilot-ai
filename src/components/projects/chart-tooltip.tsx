"use client";

type TooltipProps = {
  active?: boolean;
  payload?: any[];
  label?: string;
  total: number;
};

export default function ChartTooltip({
  active,
  payload,
  label,
  total,
}: TooltipProps) {
  if (
    !active ||
    !payload ||
    payload.length === 0
  ) {
    return null;
  }

  const value = Number(payload[0].value);

  const color = payload[0].fill;

  const percentage =
    total === 0
      ? 0
      : Math.round((value / total) * 100);

  return (
    <div className="rounded-xl border bg-background p-4 shadow-xl">
      <div className="mb-3 flex items-center gap-2">
        <div
          className="h-3 w-3 rounded-full"
          style={{
            backgroundColor: color,
          }}
        />

        <p className="font-semibold">
          {label}
        </p>
      </div>

      <div className="space-y-1 text-sm">
        <p>
          <span className="text-muted-foreground">
            Projects:
          </span>{" "}
          <span className="font-semibold">
            {value}
          </span>
        </p>

        <p>
          <span className="text-muted-foreground">
            Share:
          </span>{" "}
          <span className="font-semibold">
            {percentage}%
          </span>
        </p>
      </div>
    </div>
  );
}