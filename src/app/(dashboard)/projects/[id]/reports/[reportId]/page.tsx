import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

import { createClient } from "@/lib/auth/server";

type Props = {
  params: Promise<{
    id: string;
    reportId: string;
  }>;
};

export default async function ReportPage({
  params,
}: Props) {
  const { id, reportId } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  // Verify project belongs to user
  const { data: project } = await supabase
    .from("projects")
    .select("id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!project) {
    notFound();
  }

  // Load report
  const { data: report } = await supabase
    .from("reports")
    .select("*")
    .eq("id", reportId)
    .eq("project_id", id)
    .single();

  if (!report) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          {report.title}
        </h1>

        <p className="text-muted-foreground">
          Generated on{" "}
          {new Date(
            report.created_at
          ).toLocaleString()}
        </p>
      </div>

      <article className="prose prose-neutral max-w-none dark:prose-invert">
        <ReactMarkdown>
          {report.content}
        </ReactMarkdown>
      </article>
    </div>
  );
}