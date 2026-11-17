import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import { Fragment } from "react";

/** Diagrama simple de capas: cajas de vidrio unidas por flechas (vertical en móvil). */
const ArchitectureDiagram = ({ layers }: { layers: string[] }) => {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center" aria-label="Capas de la arquitectura">
      {layers.map((layer, index) => (
        <Fragment key={layer}>
          <li className="glass flex-1 rounded-md px-4 py-3 text-center font-mono text-sm text-ink">
            {layer}
          </li>
          {index < layers.length - 1 && (
            <li aria-hidden="true" className="flex justify-center text-accent">
              <FiArrowDown className="h-4 w-4 md:hidden" />
              <FiArrowRight className="hidden h-4 w-4 md:block" />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  );
};

export default ArchitectureDiagram;
