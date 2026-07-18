"use client";

import { Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import GenerateButton from "./generate-button";

type Project = {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage?: string | null;
};

type Report = {
  id: string;
  title: string;
  description: string;
};

type Props = {
  project: Project;
  report: Report;
};

export default function ReportTypeCard({
  project,
  report,
}: Props) {
  return (
    <Card className="transition-all hover:border-primary hover:shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-3">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>

          <CardTitle>
            {report.title}
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <p className="text-sm text-muted-foreground">
          {report.description}
        </p>

        <GenerateButton
          projectId={project.id}
          reportType={report.id}
        />
      </CardContent>
    </Card>
  );
}