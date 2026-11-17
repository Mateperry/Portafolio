import Reveal from "../../components/ui/Reveal";
import type { Project } from "../../data/types";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, headingLevel }: { projects: Project[]; headingLevel?: "h2" | "h3" }) => {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <Reveal className="h-full">
            <ProjectCard project={project} headingLevel={headingLevel} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
};

export default ProjectList;
