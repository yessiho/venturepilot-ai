import Link from "next/link";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

type Props = {
  report: any;
};

export default function ReportCard({
  report,
}: Props) {
  return (
    <Link
      href={`/projects/${report.project_id}/reports/${report.id}`}
    >
      <Card className="transition hover:shadow-lg hover:border-primary cursor-pointer">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              {report.report_type}
            </CardTitle>

            <Badge>
              {report.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground">
            Created{" "}
            {new Date(
              report.created_at
            ).toLocaleDateString()}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}