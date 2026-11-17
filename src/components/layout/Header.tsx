import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import { profile } from "../../data/profile";
import { cn } from "../../lib/cn";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";
import { NAV_ITEMS } from "./navItems";

const SCROLL_THRESHOLD = 16;
const MOBILE_MENU_ID = "menu-movil";
const FOCUSABLE = 'a[href], button:not([disabled])';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-full px-3 py-1.5 text-sm transition-colors",
    isActive ? "bg-accent-soft text-ink font-medium" : "text-ink-muted hover:text-ink hover:bg-accent-soft/60",
  );

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  // La barra gana opacidad al bajar un poco
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra el menú al navegar
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Menú móvil: Escape, clic fuera y foco atrapado
  useEffect(() => {
    if (!menuOpen) return undefined;
    const panel = panelRef.current;
    const items = () => [
      toggleRef.current,
      ...Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
    ].filter((item): item is HTMLElement => Boolean(item));
    items()[1]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = items();
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={cn(
          "glass mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pl-2 pr-1.5 transition-shadow duration-300",
          scrolled && "glass-strong",
        )}
      >
        <NavLink to="/" className="flex items-center gap-2 rounded-full pr-2" aria-label={`${profile.name}, ir al inicio`}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-mono text-sm font-semibold text-accent-ink"
          >
            MC
          </span>
          <span className="hidden text-sm font-semibold text-ink sm:inline">{profile.name}</span>
        </NavLink>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Mateo Castro (se abre en otra pestaña)"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft sm:inline-flex"
          >
            <FaGithub aria-hidden="true" className="h-[18px] w-[18px]" />
          </a>
          <Button href={profile.links.cv} target="_blank" rel="noopener noreferrer" size="sm" className="hidden sm:inline-flex">
            CV
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft md:hidden"
          >
            {menuOpen ? <FiX aria-hidden="true" className="h-5 w-5" /> : <FiMenu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={panelRef}
          id={MOBILE_MENU_ID}
          className="glass-strong mx-auto mt-2 max-w-5xl rounded-lg p-3 md:hidden"
        >
          <nav aria-label="Principal móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => cn(navLinkClass({ isActive }), "px-4 py-2.5 text-base")}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-line pt-3">
            <Button href={profile.links.cv} target="_blank" rel="noopener noreferrer" size="sm" className="flex-1">
              Ver CV
            </Button>
            <Button href={profile.links.github} target="_blank" rel="noopener noreferrer" size="sm" variant="secondary" className="flex-1">
              <FaGithub aria-hidden="true" /> GitHub
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
