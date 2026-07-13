import Link from "next/link";
import { notFound } from "next/navigation";

import { Plus } from "lucide-react";

import { createClient } from "@/lib/auth/server";

import ReportHeader from "@/components/reports/report-header";
import ReportList from "@/components/reports/report-list";

import { Button } from "@/components/ui/button";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ReportsPage({
  params,
}: Props) {
  const { id } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  // Verify project belongs to user
  const { data: project, error: projectError } =
    await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

  if (projectError || !project) {
    notFound();
  }

  // Load reports
  const {
    data: reports,
    error: reportsError,
  } = await supabase
    .from("reports")
    .select("*")
    .eq("project_id", id)
    .order("created_at", {
      ascending: false,
    });

  if (reportsError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700">
        <h2 className="font-semibold">
          Failed to load reports
        </h2>

        <p className="mt-2">
          {reportsError.message}
        </p>
      </div>
    );
  }

  const reportList = reports ?? [];

  return (
    <div className="space-y-8">
      <ReportHeader project={project} />

      {reportList.length === 0 ? (
        <div className="rounded-xl border border-dashed p-16 text-center">
          <h2 className="text-2xl font-semibold">
            No reports yet
          </h2>

          <p className="mt-3 text-muted-foreground">
            Generate your first AI business report for this
            project.
          </p>

          <Button
            asChild
            className="mt-8"
          >
            <Link href={`/projects/${id}/generate`}>
              <Plus className="mr-2 h-4 w-4" />
              Generate Report
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="flex justify-end">
            <Button asChild>
              <Link href={`/projects/${id}/generate`}>
                <Plus className="mr-2 h-4 w-4" />
                Generate Report
              </Link>
            </Button>
          </div>

          <ReportList reports={reportList} />
        </>
      )}
    </div>
  );
}