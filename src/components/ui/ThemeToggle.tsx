import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { cn } from "../../lib/cn";
import { useTheme, type Theme } from "../../lib/useTheme";

const NEXT_THEME: Record<Theme, Theme> = { light: "dark", dark: "system", system: "light" };
const THEME_LABELS: Record<Theme, string> = { light: "claro", dark: "oscuro", system: "del sistema" };
const ICONS = { light: FiSun, dark: FiMoon, system: FiMonitor };

/** Alterna entre tema claro, oscuro y del sistema. */
const ThemeToggle = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useTheme();
  const next = NEXT_THEME[theme];
  const Icon = ICONS[theme];

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Tema ${THEME_LABELS[theme]}. Cambiar a tema ${THEME_LABELS[next]}`}
      title={`Tema ${THEME_LABELS[theme]}`}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft",
        className,
      )}
    >
      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
    </button>
  );
};

export default ThemeToggle;
