import Button from "../../components/ui/Button";
import Section from "../../components/ui/Section";
import { getFeaturedProjects } from "../../data/projects";
import ProjectList from "./ProjectList";

const FeaturedProjects = () => {
  return (
    <Section
      id="proyectos"
      eyebrow="Trabajo"
      title="Proyectos destacados"
      subtitle="Aplicaciones con frontend, APIs y bases de datos."
    >
      <ProjectList projects={getFeaturedProjects()} />
      <div className="mt-10 flex justify-center">
        <Button to="/proyectos" variant="secondary">
          Ver todos los proyectos
        </Button>
      </div>
    </Section>
  );
};

export default FeaturedProjects;
