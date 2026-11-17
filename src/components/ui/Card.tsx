import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type CardVariant = "glass" | "solid";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

/** Contenedor con vidrio (capas flotantes) o sólido (formularios y texto largo). */
const Card = ({ variant = "glass", className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        "rounded-lg",
        variant === "glass" ? "glass" : "bg-surface border border-line shadow-sm",
        className,
      )}
      {...props}
    />
  );
};

export default Card;
