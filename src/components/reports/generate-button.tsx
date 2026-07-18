"use client";

import { useTransition } from "react";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

import { generateReportAction } from "@/actions/generate-report";

import type { AIReportType } from "@/lib/ai/types";

type Props = {
  projectId: string;
  reportType: AIReportType;
};

export default function GenerateButton({
  projectId,
  reportType,
}: Props) {
  const [isPending, startTransition] =
    useTransition();

  function handleClick() {
    startTransition(async () => {
      await generateReportAction(
        projectId,
        reportType
      );
    });
  }

  return (
    <Button
      onClick={handleClick}
      disabled={isPending}
      className="w-full"
    >
      <Sparkles className="mr-2 h-4 w-4" />

      {isPending
        ? "Generating..."
        : "Generate"}
    </Button>
  );
}