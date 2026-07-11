import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProjectForm from "@/components/projects/project-form";

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            Create New Project
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Tell VenturePilot about your startup idea.
          </p>
        </CardHeader>

        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>
    </div>
  );
}