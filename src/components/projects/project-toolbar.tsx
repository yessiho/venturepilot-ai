"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { Input } from "@/components/ui/input";

export default function ProjectToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isPending, startTransition] = useTransition();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    startTransition(() => {
      router.push(`/projects?${params.toString()}`);
    });
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

        <Input
          placeholder="Search projects..."
          defaultValue={searchParams.get("search") ?? ""}
          className="pl-10"
          onChange={(e) =>
            updateParam("search", e.target.value)
          }
        />
      </div>

      <select
        defaultValue={searchParams.get("stage") ?? ""}
        onChange={(e) =>
          updateParam("stage", e.target.value)
        }
        className="h-10 rounded-md border bg-background px-3"
        disabled={isPending}
      >
        <option value="">All Stages</option>
        <option value="Idea">Idea</option>
        <option value="MVP">MVP</option>
        <option value="Beta">Beta</option>
        <option value="Growth">Growth</option>
        <option value="Scaling">Scaling</option>
      </select>
    </div>
  );
}