import { Link } from "react-router-dom";
import type { Project } from "../../data/types";
import TechBadge from "./TechBadge";

/**
 * Tarjeta de proyecto de la página de proyectos.
 * compact: versión corta de "Otros proyectos" (primer párrafo y solo "Ver más").
 */
const ProjectCard = ({ project, compact = false }: { project: Project; compact?: boolean }) => {
  return (
    <div className="bg-[#1f1f2e] border border-purple-500 p-5 rounded-xl shadow-lg hover:scale-105 transition">
      <img
        src={project.image}
        alt={project.title}
        width={1600}
        height={975}
        loading="lazy"
        decoding="async"
        className="w-full h-40 object-contain mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

      {compact ? (
        <p className="text-sm text-gray-300 mb-4 line-clamp-4">{project.description[0]}</p>
      ) : (
        <>
          <p className="text-sm text-gray-300 mb-4">{project.summary}</p>
          <div className="flex flex-wrap gap-3 mb-4">
            {project.stack.map((key) => (
              <TechBadge key={key} techKey={key} />
            ))}
          </div>
        </>
      )}

      <div className="flex gap-3 flex-wrap">
        {!compact && (
          <>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-purple-700 text-white px-3 py-1 rounded hover:bg-purple-800 transition"
            >
              GitHub
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-100 text-black px-3 py-1 rounded hover:bg-gray-300 transition"
              >
                Página
              </a>
            )}
          </>
        )}
        <Link
          to={`/proyecto/${project.slug}`}
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
        >
          Ver más
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
