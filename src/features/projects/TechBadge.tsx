import { Chip } from "../../components/ui/Chip";
import { getTechnology } from "../../data/technologies";

/** Chip de una tecnología por su key. No pinta nada si la key no existe. */
const TechBadge = ({ techKey, className }: { techKey: string; className?: string }) => {
  const tech = getTechnology(techKey);
  if (!tech) return null;

  return (
    <Chip icon={tech.icon} className={className}>
      {tech.label}
    </Chip>
  );
};

export default TechBadge;
