"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Clock3,
  ListTodo,
  Search,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import CoachTaskItem from "./coach-task-item";
import CoachProgress from "./coach-progress";

type Task = {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority?: "high" | "medium" | "low";
  impact?: number;
  estimated_score?: number;
  completed: boolean;
};

type Props = {
  tasks: Task[];
};

export default function CoachTaskList({
  tasks,
}: Props) {
  const [filter, setFilter] = useState<
    "all" | "pending" | "completed"
  >("all");

  const [search, setSearch] = useState("");

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = tasks.length - completed;

  const percentage =
    tasks.length === 0
      ? 0
      : Math.round(
          (completed / tasks.length) * 100
        );

  const filteredTasks = useMemo(() => {
    let list = [...tasks];

    if (filter === "pending") {
      list = list.filter(
        (task) => !task.completed
      );
    }

    if (filter === "completed") {
      list = list.filter(
        (task) => task.completed
      );
    }

    if (search.trim()) {
      const keyword =
        search.toLowerCase();

      list = list.filter(
        (task) =>
          task.title
            .toLowerCase()
            .includes(keyword) ||
          task.category
            .toLowerCase()
            .includes(keyword) ||
          task.description
            ?.toLowerCase()
            .includes(keyword)
      );
    }

    return list;
  }, [tasks, filter, search]);

  return (
    <Card className="overflow-hidden border-0 shadow-xl">
      {/* Header */}

      <CardHeader className="space-y-6 bg-gradient-to-r from-primary/5 via-background to-primary/10">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <ClipboardList className="h-7 w-7 text-primary" />

              Startup Coach
            </CardTitle>

            <p className="mt-2 text-muted-foreground">
              Complete founder milestones to
              improve your startup health,
              investor readiness, and business
              score.
            </p>
          </div>

          <Badge className="self-start px-5 py-2 text-base">
            {percentage}% Complete
          </Badge>
        </div>

        {/* Stats */}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-background p-5">
            <div className="mb-2 flex items-center gap-2">
              <ListTodo className="h-5 w-5 text-primary" />

              <span className="text-sm text-muted-foreground">
                Total Tasks
              </span>
            </div>

            <p className="text-3xl font-bold">
              {tasks.length}
            </p>
          </div>

          <div className="rounded-xl border bg-background p-5">
            <div className="mb-2 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />

              <span className="text-sm text-muted-foreground">
                Completed
              </span>
            </div>

            <p className="text-3xl font-bold text-green-600">
              {completed}
            </p>
          </div>

          <div className="rounded-xl border bg-background p-5">
            <div className="mb-2 flex items-center gap-2">
              <Clock3 className="h-5 w-5 text-amber-500" />

              <span className="text-sm text-muted-foreground">
                Remaining
              </span>
            </div>

            <p className="text-3xl font-bold text-amber-600">
              {pending}
            </p>
          </div>
        </div>

        <CoachProgress
          completed={completed}
          total={tasks.length}
        />

        {/* Search & Filters */}

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative w-full xl:max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <Input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search tasks..."
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={
                filter === "all"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setFilter("all")
              }
            >
              All ({tasks.length})
            </Button>

            <Button
              size="sm"
              variant={
                filter === "pending"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setFilter("pending")
              }
            >
              Pending ({pending})
            </Button>

            <Button
              size="sm"
              variant={
                filter === "completed"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setFilter(
                  "completed"
                )
              }
            >
              Completed ({completed})
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 p-6">
        {filteredTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed py-20 text-center">
            <CheckCircle2 className="mx-auto mb-5 h-14 w-14 text-green-500" />

            <h3 className="text-xl font-semibold">
              Nothing to show
            </h3>

            <p className="mt-3 text-muted-foreground">
              Try changing your search or
              filter selection.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredTasks.map(
              (task) => (
                <CoachTaskItem
                  key={task.id}
                  task={task}
                />
              )
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}