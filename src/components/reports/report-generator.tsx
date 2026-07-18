"use client";

import { REPORT_TYPES } from "@/lib/report-types";

import ReportTypeCard from "./report-type-card";

type Project = {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage?: string | null;
};

type Props = {
  project: Project;
};

export default function ReportGenerator({
  project,
}: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Generate AI Report
        </h1>

        <p className="mt-2 text-muted-foreground">
          Select the report you want AI to generate for{" "}
          <span className="font-semibold">
            {project.name}
          </span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {REPORT_TYPES.map((report) => (
          <ReportTypeCard
            key={report.id}
            project={project}
            report={report}
          />
        ))}
      </div>
    </div>
  );
}