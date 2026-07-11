"use client";

import { Search, X } from "lucide-react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useTransition } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  totalProjects?: number;
};

export default function ProjectToolbar({
  totalProjects,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isPending, startTransition] =
    useTransition();

  function updateParam(
    key: string,
    value: string
  ) {
    const params = new URLSearchParams(
      searchParams
    );

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    startTransition(() => {
      router.push(`/projects?${params.toString()}`);
    });
  }

  function clearFilters() {
    startTransition(() => {
      router.push("/projects");
    });
  }

  const hasFilters =
    searchParams.has("search") ||
    searchParams.has("stage");

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        {/* Search */}

        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder="Search projects..."
            defaultValue={
              searchParams.get("search") ?? ""
            }
            className="pl-10"
            disabled={isPending}
            onChange={(e) =>
              updateParam(
                "search",
                e.target.value
              )
            }
          />
        </div>

        {/* Stage */}

        <select
          defaultValue={
            searchParams.get("stage") ?? ""
          }
          onChange={(e) =>
            updateParam(
              "stage",
              e.target.value
            )
          }
          disabled={isPending}
          className="h-10 rounded-md border bg-background px-3 text-sm"
        >
          <option value="">
            All Stages
          </option>
          <option value="Idea">
            Idea
          </option>
          <option value="MVP">
            MVP
          </option>
          <option value="Beta">
            Beta
          </option>
          <option value="Growth">
            Growth
          </option>
          <option value="Scaling">
            Scaling
          </option>
        </select>

        {/* Clear */}

        {hasFilters && (
          <Button
            variant="outline"
            onClick={clearFilters}
            disabled={isPending}
          >
            <X className="mr-2 h-4 w-4" />
            Clear
          </Button>
        )}
      </div>

      {/* Right Side */}

      <div className="text-sm text-muted-foreground">
        {typeof totalProjects === "number" && (
          <>
            <span className="font-semibold text-foreground">
              {totalProjects}
            </span>{" "}
            project
            {totalProjects !== 1 && "s"}
          </>
        )}

        {isPending && (
          <span className="ml-3 animate-pulse">
            Updating...
          </span>
        )}
      </div>
    </div>
  );
}