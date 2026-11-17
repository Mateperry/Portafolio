import { useSearchParams } from "react-router-dom";
import PageMeta from "../components/layout/PageMeta";
import { ChipButton } from "../components/ui/Chip";
import Section from "../components/ui/Section";
import { getOrderedProjects } from "../data/projects";
import type { ProjectKind } from "../data/types";
import ProjectList from "../features/projects/ProjectList";

type Filter = "todos" | ProjectKind;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "fullstack", label: "Full Stack" },
  { value: "frontend", label: "Frontend" },
];

function parseFilter(value: string | null): Filter {
  return value === "fullstack" || value === "frontend" ? value : "todos";
}

const ProjectsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = parseFilter(searchParams.get("tipo"));
  const allProjects = getOrderedProjects();
  const visible = filter === "todos" ? allProjects : allProjects.filter((project) => project.kind === filter);

  const selectFilter = (value: Filter) => {
    const next = new URLSearchParams(searchParams);
    if (value === "todos") next.delete("tipo");
    else next.set("tipo", value);
    setSearchParams(next, { replace: true });
  };

  return (
    <>
    <PageMeta title="Proyectos" description="Proyectos Full Stack y Frontend de Mateo Castro, contados como casos de estudio." />
    <Section
      as="h1"
      eyebrow="Proyectos"
      title="Proyectos"
      subtitle="Casos de estudio con el problema, la solución y el stack de cada uno."
    >
      <div role="group" aria-label="Filtrar por tipo" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((option) => (
          <ChipButton
            key={option.value}
            selected={filter === option.value}
            onClick={() => selectFilter(option.value)}
          >
            {option.label}
          </ChipButton>
        ))}
      </div>

      {visible.length > 0 ? (
        <ProjectList projects={visible} headingLevel="h2" />
      ) : (
        <p role="status" className="rounded-md border border-dashed border-line p-8 text-center text-ink-muted">
          Todavía no hay proyectos de este tipo.
        </p>
      )}
    </Section>
    </>
  );
};

export default ProjectsPage;
