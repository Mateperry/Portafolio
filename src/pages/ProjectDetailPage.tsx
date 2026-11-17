import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { Link, Navigate, useParams } from "react-router-dom";
import PageMeta from "../components/layout/PageMeta";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { getOrderedProjects, LEGACY_SLUGS } from "../data/projects";
import ArchitectureDiagram from "../features/projects/ArchitectureDiagram";
import { KIND_LABELS, KIND_TONES } from "../features/projects/projectKind";
import ProjectVideo from "../features/projects/ProjectVideo";
import TechBadge from "../features/projects/TechBadge";
import NotFoundPage from "./NotFoundPage";

const CaseSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-semibold text-ink">{title}</h2>
    {children}
  </section>
);

const ProjectDetailPage = () => {
  const { slug } = useParams();

  // Compatibilidad con URLs viejas como /proyecto/Deportes
  const legacySlug = slug ? LEGACY_SLUGS[slug] : undefined;
  if (legacySlug) return <Navigate to={`/proyecto/${legacySlug}`} replace />;

  const ordered = getOrderedProjects();
  const index = ordered.findIndex((item) => item.slug === slug);
  if (index === -1) return <NotFoundPage />;

  const project = ordered[index];
  const previous = index > 0 ? ordered[index - 1] : undefined;
  const next = index < ordered.length - 1 ? ordered[index + 1] : undefined;

  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 md:py-16">
      <PageMeta title={project.title} description={project.summary} image={project.image || undefined} />
      <Link to="/proyectos" className="mb-8 inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
        <FiArrowLeft aria-hidden="true" /> Todos los proyectos
      </Link>

      <header className="space-y-4">
        <Badge tone={KIND_TONES[project.kind]}>{KIND_LABELS[project.kind]}</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{project.title}</h1>
        <p className="max-w-2xl text-lg text-ink-muted">{project.summary}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.demoUrl && (
            <Button href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Ver demo <FiExternalLink aria-hidden="true" />
            </Button>
          )}
          {project.repoUrl && (
            <Button href={project.repoUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
              <FaGithub aria-hidden="true" /> Ver código
            </Button>
          )}
          {project.docsUrl && (
            <Button href={project.docsUrl} target="_blank" rel="noopener noreferrer" variant="ghost">
              Documentación
            </Button>
          )}
        </div>
      </header>

      {project.image && (
        <Card className="mt-10 overflow-hidden p-2">
          <img
            src={project.image}
            srcSet={project.imageSrcSet}
            sizes="(min-width: 896px) 832px, 100vw"
            alt={`Captura de ${project.title}`}
            width={1600}
            height={975}
            fetchPriority="high"
            className="w-full rounded-md"
          />
        </Card>
      )}

      <div className="mt-12 space-y-10">
        {project.problem && (
          <CaseSection title="El problema">
            <Card variant="solid" className="p-6 text-ink-muted">
              <p>{project.problem}</p>
            </Card>
          </CaseSection>
        )}

        {project.solution && (
          <CaseSection title="La solución">
            <Card variant="solid" className="p-6 text-ink-muted">
              <p>{project.solution}</p>
            </Card>
          </CaseSection>
        )}

        <CaseSection title="Descripción">
          <Card variant="solid" className="space-y-4 p-6 leading-relaxed text-ink-muted">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {project.highlights.length > 0 && (
              <>
                <h3 className="pt-2 font-semibold text-ink">Funcionalidades destacadas</h3>
                <ul className="list-disc space-y-1 pl-5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </>
            )}
          </Card>
        </CaseSection>

        {project.architecture && project.architecture.length > 0 && (
          <CaseSection title="Arquitectura">
            <ArchitectureDiagram layers={project.architecture} />
          </CaseSection>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <CaseSection title="Retos">
            <Card variant="solid" className="p-6 text-ink-muted">
              <ul className="list-disc space-y-1 pl-5">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </Card>
          </CaseSection>
        )}

        <CaseSection title="Stack">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((key) => (
              <li key={key}>
                <TechBadge techKey={key} />
              </li>
            ))}
          </ul>
        </CaseSection>

        {project.videoUrl && (
          <CaseSection title="Video">
            <ProjectVideo url={project.videoUrl} title={project.title} />
          </CaseSection>
        )}
      </div>

      <nav aria-label="Otros proyectos" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {previous ? (
          <Link to={`/proyecto/${previous.slug}`} className="glass rounded-md p-4 transition-colors hover:bg-accent-soft">
            <span className="flex items-center gap-1 font-mono text-xs text-ink-muted">
              <FiArrowLeft aria-hidden="true" /> Proyecto anterior
            </span>
            <span className="mt-1 block font-medium text-ink">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/proyecto/${next.slug}`}
            className="glass rounded-md p-4 text-right transition-colors hover:bg-accent-soft"
          >
            <span className="flex items-center justify-end gap-1 font-mono text-xs text-ink-muted">
              Proyecto siguiente <FiArrowRight aria-hidden="true" />
            </span>
            <span className="mt-1 block font-medium text-ink">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
};

export default ProjectDetailPage;
