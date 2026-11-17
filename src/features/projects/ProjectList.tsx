import type { Project } from "../../data/types";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, compact = false }: { projects: Project[]; compact?: boolean }) => {
  return (
    <div className="grid md:grid-cols-3 gap-10">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} compact={compact} />
      ))}
    </div>
  );
};

export default ProjectList;
