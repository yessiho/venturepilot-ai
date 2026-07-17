"use client";

import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  market: number;
  problem: number;
  solution: number;
  competition: number;
  businessModel: number;
  investor: number;
};

export default function StartupRadarChart({
  market,
  problem,
  solution,
  competition,
  businessModel,
  investor,
}: Props) {
  const data = [
    {
      subject: "Market",
      score: market,
    },
    {
      subject: "Problem",
      score: problem,
    },
    {
      subject: "Solution",
      score: solution,
    },
    {
      subject: "Competition",
      score: competition,
    },
    {
      subject: "Business",
      score: businessModel,
    },
    {
      subject: "Investor",
      score: investor,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Startup Radar
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[420px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <RadarChart data={data}>
              <PolarGrid />

              <PolarAngleAxis
                dataKey="subject"
              />

              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
              />

              <Radar
                dataKey="score"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}