import type { ReactNode } from "react";

/** Estilo común del texto de los modales legales. */
export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-1.5">
    <h3 className="text-sm font-semibold text-ink">{title}</h3>
    <div className="text-sm leading-relaxed text-ink-muted">{children}</div>
  </section>
);

export const LegalUpdated = ({ date }: { date: string }) => (
  <p className="pt-2 font-mono text-xs text-ink-muted">Última actualización: {date}</p>
);
