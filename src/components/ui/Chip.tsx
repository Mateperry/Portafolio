import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { IconType } from "react-icons";
import { cn } from "../../lib/cn";

interface ChipBaseProps {
  icon?: IconType;
  className?: string;
  children: ReactNode;
}

const chipClasses = (className?: string, interactive = false, selected = false) =>
  cn(
    "glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs font-medium text-ink",
    interactive &&
      "cursor-pointer transition-colors hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent",
    selected && "bg-accent text-accent-ink hover:bg-accent/90",
    className,
  );

/** Chip de solo lectura (tecnologías). */
export const Chip = ({ icon: Icon, className, children }: ChipBaseProps) => (
  <span className={chipClasses(className)}>
    {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />}
    {children}
  </span>
);

interface ChipButtonProps
  extends ChipBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  selected?: boolean;
}

/** Chip clicable (filtros). aria-pressed indica si está activo. */
export const ChipButton = ({ icon: Icon, className, children, selected = false, ...props }: ChipButtonProps) => (
  <button type="button" aria-pressed={selected} className={chipClasses(className, true, selected)} {...props}>
    {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5" />}
    {children}
  </button>
);

export default Chip;
