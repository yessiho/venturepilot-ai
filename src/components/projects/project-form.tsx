"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import { createProject } from "@/actions/create-project";

import {
  ProjectInput,
  projectSchema,
} from "@/lib/validations/project";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ProjectForm() {
  const router = useRouter();

  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      stage: "Idea",
    },
  });

  async function onSubmit(data: ProjectInput) {
    setSuccess("");
    setServerError("");

    const result = await createProject(data);

    if (!result?.success) {
      setServerError(result?.error || "Something went wrong.");
      return;
    }

    setSuccess("Project created successfully!");

    reset();

    router.push("/projects");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Project Name</Label>

        <Input
          id="name"
          placeholder="VenturePilot AI"
          {...register("name")}
        />

        {errors.name && (
          <p className="text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Startup Idea
        </Label>

        <Textarea
          id="description"
          rows={5}
          placeholder="Describe your startup idea..."
          {...register("description")}
        />

        {errors.description && (
          <p className="text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="industry">
            Industry
          </Label>

          <Input
            id="industry"
            placeholder="Artificial Intelligence"
            {...register("industry")}
          />

          {errors.industry && (
            <p className="text-sm text-red-500">
              {errors.industry.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="stage">
            Stage
          </Label>

          <select
            id="stage"
            {...register("stage")}
            className="flex h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            <option value="Idea">Idea</option>
            <option value="MVP">MVP</option>
            <option value="Beta">Beta</option>
            <option value="Growth">Growth</option>
            <option value="Scaling">Scaling</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="target_market">
          Target Market
        </Label>

        <Textarea
          id="target_market"
          rows={3}
          placeholder="Who is your ideal customer?"
          {...register("target_market")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="problem">
          Problem
        </Label>

        <Textarea
          id="problem"
          rows={4}
          placeholder="What problem does your startup solve?"
          {...register("problem")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="solution">
          Solution
        </Label>

        <Textarea
          id="solution"
          rows={4}
          placeholder="How does your startup solve it?"
          {...register("solution")}
        />
      </div>

      {success && (
        <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {serverError && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating Project...
          </>
        ) : (
          "Create Project"
        )}
      </Button>
    </form>
  );
}