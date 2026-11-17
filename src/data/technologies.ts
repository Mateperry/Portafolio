import { FaGitAlt, FaJava } from "react-icons/fa";
import {
  SiAngular,
  SiCss3,
  SiExpress,
  SiFlutter,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiGithubactions,
  SiPostgresql,
  SiReactquery,
  SiResend,
  SiSupabase,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiZod,
} from "react-icons/si";
import type { TechCategory, TechLevel, Technology } from "./types";

// Etiquetas visibles de cada categoría y nivel
export const CATEGORY_LABELS: Record<TechCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Bases de datos",
  tools: "Herramientas",
};

export const LEVEL_LABELS: Record<TechLevel, string> = {
  daily: "Uso a diario",
  projects: "En proyectos",
  learning: "Aprendiendo",
};

/**
 * Registro único de tecnologías.
 * key: identificador que usan los proyectos en su campo stack.
 * description: texto corto para la sección de stack (opcional).
 */
export const technologies: Technology[] = [
  {
    key: "html",
    label: "HTML5",
    icon: SiHtml5,
    category: "frontend",
    level: "projects",
    description: "Base sólida para construir interfaces web semánticas.",
  },
  {
    key: "css",
    label: "CSS3",
    icon: SiCss3,
    category: "frontend",
    level: "projects",
    description: "Estilos responsivos para interfaces web.",
  },
  {
    key: "javascript",
    label: "JavaScript (ES6+)",
    icon: SiJavascript,
    category: "frontend",
    level: "projects",
    description: "Para crear interactividad y funcionalidades dinámicas en las aplicaciones.",
  },
  {
    key: "typescript",
    label: "TypeScript",
    icon: SiTypescript,
    category: "frontend",
    level: "projects",
  },
  {
    key: "react",
    label: "React",
    icon: SiReact,
    category: "frontend",
    level: "projects",
    description: "Desarrollo de interfaces dinámicas, reutilizables y eficientes.",
  },
  {
    key: "angular",
    label: "Angular",
    icon: SiAngular,
    category: "frontend",
    level: "learning",
    description: "Explorando nuevas formas de desarrollar aplicaciones escalables con TypeScript.",
  },
  {
    key: "tailwind",
    label: "Tailwind CSS",
    icon: SiTailwindcss,
    category: "frontend",
    level: "projects",
    description: "Sistema de clases utilitarias para interfaces modernas y eficientes.",
  },
  {
    key: "react-query",
    label: "React Query",
    icon: SiReactquery,
    category: "frontend",
    level: "projects",
  },
  {
    key: "vite",
    label: "Vite",
    icon: SiVite,
    category: "tools",
    level: "projects",
  },
  {
    key: "flutter",
    label: "Flutter",
    icon: SiFlutter,
    category: "frontend",
    level: "learning",
    description: "Framework de código abierto para apps móviles y web.",
  },
  {
    key: "node",
    label: "Node.js",
    icon: SiNodedotjs,
    category: "backend",
    level: "learning",
    description: "Desarrollo de aplicaciones del lado del servidor.",
  },
  {
    key: "express",
    label: "Express.js",
    icon: SiExpress,
    category: "backend",
    level: "learning",
  },
  {
    key: "vercel-functions",
    label: "Funciones serverless (Vercel)",
    icon: SiVercel,
    category: "backend",
    level: "projects",
  },
  {
    key: "zod",
    label: "Zod",
    icon: SiZod,
    category: "backend",
    level: "projects",
  },
  {
    key: "resend",
    label: "Resend",
    icon: SiResend,
    category: "backend",
    level: "projects",
  },
  {
    key: "python",
    label: "Python",
    icon: SiPython,
    category: "backend",
    level: "learning",
    description: "Automatización de tareas, análisis de datos, IA y más.",
  },
  {
    key: "java",
    label: "Java",
    icon: FaJava,
    category: "backend",
    level: "learning",
    description: "Desarrollo de aplicaciones web y móviles robustas.",
  },
  {
    key: "mysql",
    label: "MySQL",
    icon: SiMysql,
    category: "database",
    level: "projects",
    description: "Gestión de bases de datos relacionales.",
  },
  {
    key: "supabase",
    label: "Supabase",
    icon: SiSupabase,
    category: "database",
    level: "projects",
  },
  {
    key: "postgresql",
    label: "PostgreSQL",
    icon: SiPostgresql,
    category: "database",
    level: "projects",
  },
  {
    key: "mongodb",
    label: "MongoDB",
    icon: SiMongodb,
    category: "database",
    level: "learning",
    description: "NoSQL para estructuras más flexibles.",
  },
  {
    key: "git",
    label: "Git y GitHub",
    icon: FaGitAlt,
    category: "tools",
    level: "projects",
    description: "Control de versiones para un desarrollo colaborativo eficaz.",
  },
  {
    key: "github-actions",
    label: "GitHub Actions",
    icon: SiGithubactions,
    category: "tools",
    level: "projects",
  },
  {
    key: "vitest",
    label: "Vitest",
    icon: SiVitest,
    category: "tools",
    level: "projects",
  },
  {
    key: "vercel",
    label: "Vercel",
    icon: SiVercel,
    category: "tools",
    level: "projects",
  },
];

const technologiesByKey = new Map(technologies.map((tech) => [tech.key, tech]));

/** Devuelve la tecnología por su key o undefined si no existe. */
export function getTechnology(key: string): Technology | undefined {
  return technologiesByKey.get(key);
}
