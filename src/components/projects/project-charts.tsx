"use client";

import { useRouter } from "next/navigation";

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

type Props = {
  stageCounts: Record<string, number>;
  monthlyData: {
    month: string;
    projects: number;
  }[];
};

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6",
  "#22c55e",
  "#ef4444",
  "#06b6d4",
];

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

  function goToStage(stage: string) {
    router.push(
      `/projects?stage=${encodeURIComponent(stage)}`
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Stage Bar Chart */}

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
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="stage" />

              <YAxis allowDecimals={false} />

              <Tooltip />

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
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index % COLORS.length
                      ]
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Pie Chart */}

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
                label
                cursor="pointer"
                onClick={(entry) => {
                  if (entry?.stage) {
                    goToStage(entry.stage);
                  }
                }}
              >
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index % COLORS.length
                      ]
                    }
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Growth */}

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>
            Project Growth Over Time
          </CardTitle>
        </CardHeader>

        <CardContent className="h-96">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="projects"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 8 }}
                animationDuration={800}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}