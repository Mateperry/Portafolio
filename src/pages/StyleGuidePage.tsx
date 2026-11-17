import { useEffect, useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { Chip, ChipButton } from "../components/ui/Chip";
import { Input, Textarea } from "../components/ui/Input";
import Modal from "../components/ui/Modal";
import Section from "../components/ui/Section";
import Skeleton from "../components/ui/Skeleton";
import ThemeToggle from "../components/ui/ThemeToggle";
import { projects } from "../data/projects";
import { getTechnology } from "../data/technologies";
import { contrastRatio, parseRgbChannels } from "../lib/contrast";
import { useModal } from "../lib/useModal";
import { useTheme } from "../lib/useTheme";

// Pares texto/fondo que deben cumplir 4,5:1
const SWATCHES = [
  { token: "bg", label: "Fondo", text: "ink" },
  { token: "surface", label: "Superficie", text: "ink" },
  { token: "surface-muted", label: "Superficie atenuada", text: "ink" },
  { token: "ink", label: "Texto", text: "bg" },
  { token: "ink-muted", label: "Texto secundario", text: "bg" },
  { token: "accent", label: "Acento", text: "accent-ink" },
  { token: "accent-soft", label: "Acento suave", text: "accent" },
  { token: "cyan", label: "Cian", text: "bg" },
  { token: "success", label: "Éxito", text: "bg" },
  { token: "danger", label: "Error", text: "bg" },
  { token: "line", label: "Borde", text: "ink" },
] as const;

function readToken(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`);
}

function useContrasts(themeKey: string) {
  const [ratios, setRatios] = useState<Record<string, number | null>>({});

  useEffect(() => {
    const next: Record<string, number | null> = {};
    for (const swatch of SWATCHES) {
      const background = parseRgbChannels(readToken(swatch.token));
      const foreground = parseRgbChannels(readToken(swatch.text));
      next[swatch.token] = background && foreground ? contrastRatio(foreground, background) : null;
    }
    setRatios(next);
  }, [themeKey]);

  return ratios;
}

const TYPE_SCALE = [
  { className: "text-5xl font-semibold tracking-tight", label: "Título 48" },
  { className: "text-4xl font-semibold tracking-tight", label: "Título 36" },
  { className: "text-2xl font-semibold", label: "Subtítulo 24" },
  { className: "text-lg", label: "Texto destacado 18" },
  { className: "text-base text-ink-muted", label: "Texto 16" },
  { className: "font-mono text-xs uppercase tracking-widest text-accent", label: "Etiqueta mono 12" },
];

const StyleGuidePage = () => {
  const { resolvedTheme } = useTheme();
  const ratios = useContrasts(resolvedTheme);
  const modal = useModal();
  const sampleProjects = projects.slice(0, 3);

  return (
    <div className="pb-24">
      {/* Barra de vidrio de ejemplo, fija sobre el contenido */}
      <div className="sticky top-4 z-40 mx-auto mt-4 flex max-w-5xl items-center justify-between rounded-full px-4 py-2 glass">
        <span className="font-semibold">Guía de estilos</span>
        <nav aria-label="Ejemplo de navegación" className="hidden gap-1 sm:flex">
          <a className="rounded-full bg-accent-soft px-3 py-1.5 text-sm text-ink" href="#colores">Colores</a>
          <a className="rounded-full px-3 py-1.5 text-sm hover:bg-accent-soft" href="#componentes">Componentes</a>
          <a className="rounded-full px-3 py-1.5 text-sm hover:bg-accent-soft" href="#proyectos">Proyectos</a>
        </nav>
        <ThemeToggle />
      </div>

      <Section as="h1" eyebrow="Fase 4" title="Sistema de diseño" subtitle={`Tema efectivo: ${resolvedTheme === "dark" ? "oscuro" : "claro"}. Cambia el tema con el botón de la barra.`}>
        <div id="colores" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SWATCHES.map((swatch) => {
            const ratio = ratios[swatch.token];
            const passes = ratio !== null && ratio !== undefined && ratio >= 4.5;
            return (
              <div key={swatch.token} className="overflow-hidden rounded-md border border-line">
                <div
                  className="flex h-20 items-end p-3 text-sm font-medium"
                  // Valores calculados desde los tokens: imposible expresarlos como clase estática
                  style={{ backgroundColor: `rgb(var(--color-${swatch.token}))`, color: `rgb(var(--color-${swatch.text}))` }}
                >
                  Aa · {swatch.label}
                </div>
                <div className="flex items-center justify-between bg-surface px-3 py-2 text-xs">
                  <code className="font-mono text-ink-muted">--color-{swatch.token}</code>
                  <Badge tone={passes ? "success" : "neutral"}>
                    {ratio ? `${ratio.toFixed(1)}:1` : "—"}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="Tipografía" subtitle="Geist para títulos y texto; Geist Mono para etiquetas técnicas.">
        <div className="space-y-4">
          {TYPE_SCALE.map((item) => (
            <p key={item.label} className={item.className}>
              {item.label} · Desarrollador Full Stack
            </p>
          ))}
        </div>
      </Section>

      <Section id="componentes" title="Componentes">
        <div className="space-y-10">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primario</Button>
            <Button variant="secondary">Secundario</Button>
            <Button variant="ghost">Fantasma</Button>
            <Button size="sm">Pequeño</Button>
            <Button loading>Enviando</Button>
            <Button variant="secondary" onClick={modal.open}>Abrir modal</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Neutral</Badge>
            <Badge tone="accent">Full Stack</Badge>
            <Badge tone="cyan">Backend</Badge>
            <Badge tone="success">Uso a diario</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip icon={getTechnology("react")?.icon}>React</Chip>
            <Chip icon={getTechnology("node")?.icon}>Node.js</Chip>
            <ChipButton selected>Todos</ChipButton>
            <ChipButton>Frontend</ChipButton>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-6">
              <h3 className="mb-2 font-semibold">Tarjeta de vidrio</h3>
              <p className="text-sm text-ink-muted">Para navegación, tarjetas, modales, chips y footer.</p>
            </Card>
            <Card variant="solid" className="p-6">
              <h3 className="mb-2 font-semibold">Tarjeta sólida</h3>
              <p className="text-sm text-ink-muted">Para formularios y texto largo.</p>
            </Card>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      </Section>

      <Section id="proyectos" title="Tarjetas de proyecto" subtitle="Datos reales de src/data/projects.">
        <div className="grid gap-6 md:grid-cols-3">
          {sampleProjects.map((project) => (
            <Card key={project.slug} className="flex flex-col overflow-hidden">
              <img src={project.image} alt="" width={1600} height={975} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <Badge tone={project.kind === "fullstack" ? "accent" : "neutral"} className="self-start">
                  {project.kind === "fullstack" ? "Full Stack" : "Frontend"}
                </Badge>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="line-clamp-3 text-sm text-ink-muted">{project.summary}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Formulario de ejemplo">
        <Card variant="solid" className="max-w-xl space-y-4 p-6">
          <Input label="Nombre" placeholder="Tu nombre" />
          <Input label="Correo" type="email" placeholder="tu@correo.com" error="Escribe un correo válido." />
          <Textarea label="Mensaje" placeholder="¿En qué te puedo ayudar?" hint="Mínimo 10 caracteres." />
          <Button>Enviar mensaje</Button>
        </Card>
      </Section>

      <Modal isOpen={modal.isOpen} onClose={modal.close} title="Modal de ejemplo">
        <p className="text-sm text-ink-muted">Cierra con Escape, con la X o haciendo clic fuera.</p>
        <div className="mt-6 flex justify-end">
          <Button onClick={modal.close}>Entendido</Button>
        </div>
      </Modal>
    </div>
  );
};

export default StyleGuidePage;
