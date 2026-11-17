import { FaGithub } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import type { Project } from "../../data/types";
import { KIND_LABELS, KIND_TONES } from "./projectKind";
import TechBadge from "./TechBadge";

const MAX_CHIPS = 5;

/** Tarjeta de vidrio de un proyecto: imagen, tipo, título, resumen, stack y enlaces. */
/** headingLevel: h2 cuando la tarjeta está justo bajo el h1 de la página, h3 dentro de una sección. */
const ProjectCard = ({ project, headingLevel: Heading = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) => {
  const visibleStack = project.stack.slice(0, MAX_CHIPS);
  const hiddenCount = project.stack.length - visibleStack.length;

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md">
      <div className="overflow-hidden border-b border-line/60">
        {project.image ? (
          <img
            src={project.image}
            srcSet={project.imageSrcSet}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            alt={`Captura de ${project.title}`}
            width={1600}
            height={975}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div aria-hidden="true" className="flex aspect-[16/10] w-full items-center justify-center bg-surface-muted font-mono text-sm text-ink-muted">
            {project.title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Badge tone={KIND_TONES[project.kind]} className="self-start">
          {KIND_LABELS[project.kind]}
        </Badge>
        <Heading className="text-lg font-semibold text-ink">{project.title}</Heading>
        <p className="line-clamp-3 text-sm text-ink-muted">{project.summary}</p>

        <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías">
          {visibleStack.map((key) => (
            <li key={key}>
              <TechBadge techKey={key} />
            </li>
          ))}
          {hiddenCount > 0 && (
            <li className="self-center font-mono text-xs text-ink-muted">+{hiddenCount}</li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-4 pt-2 text-sm font-medium">
          <Link
            to={`/proyecto/${project.slug}`}
            className="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline"
          >
            Ver caso <FiArrowRight aria-hidden="true" />
            <span className="sr-only">de {project.title}</span>
          </Link>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink"
            >
              <FaGithub aria-hidden="true" /> Código
              <span className="sr-only">de {project.title} (se abre en otra pestaña)</span>
            </a>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
