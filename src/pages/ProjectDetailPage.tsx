import { Navigate, useParams } from "react-router-dom";
import { getProjectBySlug, LEGACY_SLUGS, projects } from "../data/projects";
import ProjectList from "../features/projects/ProjectList";
import TechBadge from "../features/projects/TechBadge";
import NotFoundPage from "./NotFoundPage";

const ProjectDetailPage = () => {
  const { slug } = useParams();

  // Compatibilidad con URLs viejas como /proyecto/Deportes
  const legacySlug = slug ? LEGACY_SLUGS[slug] : undefined;
  if (legacySlug) return <Navigate to={`/proyecto/${legacySlug}`} replace />;

  const project = getProjectBySlug(slug);
  if (!project) return <NotFoundPage />;

  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <section className="text-white py-20 px-6 md:px-20">
      <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
      <img
        src={project.image}
        alt={project.title}
        width={1600}
        height={975}
        className="w-full max-w-4xl mx-auto rounded-lg mb-10"
      />

      <div className="text-lg text-gray-300 mb-8 space-y-4">
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {project.highlights.length > 0 && (
          <>
            <p>Entre las funcionalidades destacadas se incluyen:</p>
            {project.highlights.map((highlight) => (
              <p key={highlight}>- {highlight}</p>
            ))}
          </>
        )}
      </div>

      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Tecnologías utilizadas</h2>
        <div className="flex flex-wrap gap-4">
          {project.stack.map((key) => (
            <TechBadge key={key} techKey={key} className="gap-2 px-3 py-2 rounded-lg text-base" />
          ))}
        </div>
      </div>

      <div className="flex gap-4 flex-wrap mb-20">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800 transition"
        >
          GitHub
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-300 transition"
          >
            Demo
          </a>
        )}
        {project.docsUrl && (
          <a
            href={project.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Documentación
          </a>
        )}
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-6 text-center">Otros proyectos</h2>
        <ProjectList projects={otherProjects} compact />
      </div>
    </section>
  );
};

export default ProjectDetailPage;
