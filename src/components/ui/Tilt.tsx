import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";

const MAX_ANGLE = 10; // grados

function canTilt() {
  if (typeof window.matchMedia !== "function") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Inclina el contenido siguiendo el mouse (reemplaza a react-parallax-tilt sin dependencia).
 * Solo con mouse y si el usuario no pidió reducir el movimiento.
 */
const Tilt = ({ children, className }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  const setTransform = (value: string) => {
    if (ref.current) ref.current.style.transform = value;
  };

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !canTilt() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    // Valores calculados con la posición del mouse: imposibles como clase de Tailwind
    setTransform(`perspective(900px) rotateX(${(-y * MAX_ANGLE).toFixed(2)}deg) rotateY(${(x * MAX_ANGLE).toFixed(2)}deg) scale(1.02)`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setTransform("")}
      className={cn("transition-transform duration-200 ease-out will-change-transform", className)}
    >
      {children}
    </div>
  );
};

export default Tilt;
