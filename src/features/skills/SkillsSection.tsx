import Badge, { type BadgeTone } from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import Reveal from "../../components/ui/Reveal";
import Section from "../../components/ui/Section";
import { CATEGORY_LABELS, LEVEL_LABELS, technologies } from "../../data/technologies";
import type { TechCategory, TechLevel } from "../../data/types";

const CATEGORY_ORDER: TechCategory[] = ["frontend", "backend", "database", "tools"];
const LEVEL_TONES: Record<TechLevel, BadgeTone> = {
  daily: "success",
  projects: "accent",
  learning: "neutral",
};

/** Stack agrupado por capas con el nivel de cada tecnología. */
const SkillsSection = () => {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Tecnologías por capa"
      subtitle="Lo que uso en proyectos y lo que estoy aprendiendo ahora."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORY_ORDER.map((category) => {
          const items = technologies.filter((tech) => tech.category === category);
          if (items.length === 0) return null;
          return (
            <Reveal key={category}>
              <Card className="h-full p-5">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
                  {CATEGORY_LABELS[category]}
                </h3>
                <ul className="space-y-3">
                  {items.map((tech) => {
                    const Icon = tech.icon;
                    return (
                      <li key={tech.key} className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2.5 text-sm font-medium text-ink">
                          <span
                            aria-hidden="true"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-accent-soft text-accent"
                          >
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          {tech.label}
                        </span>
                        <Badge tone={LEVEL_TONES[tech.level]} className="shrink-0">
                          {LEVEL_LABELS[tech.level]}
                        </Badge>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
};

export default SkillsSection;
