"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  history?: {
    month: string;
    score: number;
  }[];
};

export default function ScoreHistory({
  history = [
    {
      month: "Week 1",
      score: 60,
    },
    {
      month: "Week 2",
      score: 67,
    },
    {
      month: "Week 3",
      score: 73,
    },
    {
      month: "Week 4",
      score: 82,
    },
  ],
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Growth Trend
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[320px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={history}>
              <XAxis dataKey="month" />

              <YAxis domain={[0, 100]} />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="score"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}