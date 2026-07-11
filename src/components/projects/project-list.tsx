import ProjectCard from "./project-card";

type Props = {
  projects: any[];
};

export default function ProjectList({
  projects,
}: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </div>
  );
}