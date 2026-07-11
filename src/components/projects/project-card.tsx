import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ProjectCardProps = {
  project: {
    id: string;
    name: string;
    description: string;
    industry: string;
    stage: string;
    created_at: string;
  };
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle>{project.name}</CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              {project.industry}
            </p>
          </div>

          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {project.stage}
          </span>
        </div>
      </CardHeader>

      <CardContent>
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {project.description}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-4 w-4" />

          {new Date(
            project.created_at
          ).toLocaleDateString()}
        </div>

        <Link
          href={`/projects/${project.id}`}
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View

          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}