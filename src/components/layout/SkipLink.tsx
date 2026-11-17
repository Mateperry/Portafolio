/** Enlace oculto que aparece al recibir foco y lleva directo al contenido principal. */
const SkipLink = () => (
  <a
    href="#contenido"
    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
  >
    Saltar al contenido
  </a>
);

export default SkipLink;
