import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
    type: string;
  }>;
};

export default async function GenerateReportTypePage({
  params,
}: Props) {
  const { id, type } = await params;

  if (!id || !type) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">
        Generate Report
      </h1>

      <p className="text-muted-foreground">
        Project ID: {id}
      </p>

      <p className="text-muted-foreground">
        Report Type: {type}
      </p>

      <div className="rounded-lg border border-dashed p-8 text-center">
        <p>
          AI generation will be connected in the next step.
        </p>
      </div>
    </div>
  );
}