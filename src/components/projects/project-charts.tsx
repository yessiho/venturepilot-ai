"use client";

import { useRouter } from "next/navigation";
import { getStage } from "@/lib/project-stages";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import ChartTooltip from "./chart-tooltip";

type Props = {
  stageCounts: Record<string, number>;
  monthlyData: {
    month: string;
    projects: number;
  }[];
};

const ACCENT_COLOR = "#3b82f6";

export default function ProjectCharts({
  stageCounts,
  monthlyData,
}: Props) {
  const router = useRouter();

  const data = Object.entries(stageCounts).map(
    ([stage, value]) => ({
      stage,
      value,
    })
  );

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const hasMonthlyData =
    monthlyData.length > 0;

  function goToStage(stage: string) {
    router.push(
      `/projects?stage=${encodeURIComponent(stage)}`
    );
  }

  if (data.length === 0) {
    return (
      <Card>
        <CardContent className="flex h-80 items-center justify-center text-muted-foreground">
          No analytics available yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* ========================= */}
      {/* Projects by Stage */}
      {/* ========================= */}

      <Card>
        <CardHeader>
          <CardTitle>
            Projects by Stage
          </CardTitle>
        </CardHeader>

        <CardContent className="h-80">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={data}
              barCategoryGap={30}
              margin={{
                top: 20,
                right: 20,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="stage" />

              <YAxis allowDecimals={false} />

              <Tooltip
                content={
                  <ChartTooltip total={total} />
                }
              />

              <Bar
                dataKey="value"
                radius={[8, 8, 0, 0]}
                cursor="pointer"
                animationDuration={700}
                onClick={(entry) => {
                  if (entry?.stage) {
                    goToStage(entry.stage);
                  }
                }}
              >
                {data.map((item) => (
                  <Cell
                    key={item.stage}
                    fill={
                      getStage(item.stage).color
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ========================= */}
      {/* Pie Chart */}
      {/* ========================= */}

      <Card>
        <CardHeader>
          <CardTitle>
            Stage Distribution
          </CardTitle>
        </CardHeader>

        <CardContent className="h-80">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="stage"
                outerRadius={110}
                cursor="pointer"
                animationDuration={700}
                label={({
                  stage,
                  percent,
                }: any) =>
                  `${stage} ${(
                    (percent ?? 0) * 100
                  ).toFixed(0)}%`
                }
                onClick={(entry) => {
                  if (entry?.stage) {
                    goToStage(entry.stage);
                  }
                }}
              >
                {data.map((item) => (
                  <Cell
                    key={item.stage}
                    fill={
                      getStage(item.stage).color
                    }
                  />
                ))}
              </Pie>

              <Tooltip
                content={
                  <ChartTooltip total={total} />
                }
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ========================= */}
      {/* Monthly Growth */}
      {/* ========================= */}

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>
            Project Growth Over Time
          </CardTitle>
        </CardHeader>

        <CardContent className="h-96">
          {!hasMonthlyData ? (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              No monthly activity yet.
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart
                data={monthlyData}
                margin={{
                  top: 20,
                  right: 20,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis allowDecimals={false} />

                <Tooltip
                  content={({
                    active,
                    payload,
                    label,
                  }) => {
                    if (
                      !active ||
                      !payload ||
                      payload.length === 0
                    ) {
                      return null;
                    }

                    return (
                      <div className="rounded-xl border bg-background p-4 shadow-xl">
                        <p className="font-semibold">
                          {label}
                        </p>

                        <p className="mt-2 text-sm">
                          Projects Created:{" "}
                          <span className="font-semibold">
                            {payload[0].value}
                          </span>
                        </p>
                      </div>
                    );
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="projects"
                  stroke={ACCENT_COLOR}
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: ACCENT_COLOR,
                  }}
                  activeDot={{
                    r: 8,
                    fill: ACCENT_COLOR,
                  }}
                  animationDuration={800}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}