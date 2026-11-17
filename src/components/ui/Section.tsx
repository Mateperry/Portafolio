import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Nivel del título: h1 solo para el título principal de la página. */
  as?: "h1" | "h2";
  className?: string;
  children: ReactNode;
}

/** Contenedor de sección con título, subtítulo y espaciado estándar. */
const Section = ({ id, eyebrow, title, subtitle, as: Heading = "h2", className, children }: SectionProps) => {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24", className)}>
      {(eyebrow || title || subtitle) && (
        <header className="mb-10 max-w-2xl">
          {eyebrow && <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</p>}
          {title && (
            <Heading className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</Heading>
          )}
          {subtitle && <p className="mt-3 text-base text-ink-muted">{subtitle}</p>}
        </header>
      )}
      {children}
    </section>
  );
};

export default Section;
