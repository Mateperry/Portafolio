import { getTechnology } from "../../data/technologies";
import { cn } from "../../lib/cn";

/** Chip de una tecnología por su key. No pinta nada si la key no existe. */
const TechBadge = ({ techKey, className }: { techKey: string; className?: string }) => {
  const tech = getTechnology(techKey);
  if (!tech) return null;
  const Icon = tech.icon;

  return (
    <div
      className={cn(
        "flex items-center gap-1 px-2 py-1 rounded bg-gray-800 text-sm hover:scale-105 transition",
        className,
      )}
    >
      <Icon className="text-gray-200 text-xl" aria-hidden="true" />
      <span className="text-white">{tech.label}</span>
    </div>
  );
};

export default TechBadge;
