import { projects } from "../data/projects";
import ProjectList from "../features/projects/ProjectList";

const ProjectsPage = () => {
  return (
    <section className="text-white py-20 px-6 md:px-16 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12">Mis Proyectos 🚀</h1>
      <ProjectList projects={projects} />
    </section>
  );
};

export default ProjectsPage;
