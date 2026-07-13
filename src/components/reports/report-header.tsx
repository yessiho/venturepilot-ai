import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

type Props = {
  project: any;
};

export default function ReportHeader({
  project,
}: Props) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <Button
          variant="ghost"
          asChild
          className="mb-4"
        >
          <Link href={`/projects/${project.id}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Project
          </Link>
        </Button>

        <h1 className="text-3xl font-bold">
          AI Reports
        </h1>

        <p className="text-muted-foreground">
          {project.name}
        </p>
      </div>
    </div>
  );
}