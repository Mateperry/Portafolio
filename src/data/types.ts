import type { IconType } from "react-icons";

export type TechCategory = "frontend" | "backend" | "database" | "tools";
export type TechLevel = "daily" | "projects" | "learning";

export interface Technology {
  key: string;
  label: string;
  icon: IconType;
  category: TechCategory;
  level: TechLevel;
  /** Texto corto para la sección de stack. Sin texto no se muestra ahí. */
  description?: string;
}

export type ProjectKind = "fullstack" | "frontend";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  highlights: string[];
  /** Keys de src/data/technologies.ts */
  stack: string[];
  kind: ProjectKind;
  image: string;
  /** Versiones responsive de la imagen (640, 1280 y 1600 px). */
  imageSrcSet?: string;
  demoUrl: string;
  repoUrl: string;
  videoUrl?: string;
  docsUrl?: string;
  featured: boolean;
  /** Campos del caso de estudio: si faltan, la sección no se muestra. */
  problem?: string;
  solution?: string;
  /** Capas de la arquitectura en orden, de la interfaz a los datos. */
  architecture?: string[];
  challenges?: string[];
  role?: string;
}

export interface Profile {
  name: string;
  fullName: string;
  headline: string;
  summary: string;
  /** Párrafos de presentación (Inicio muestra los dos primeros). */
  about: string[];
  location: string;
  email: string;
  photo: string;
  photoSrcSet?: string;
  /** Versión pequeña de la foto para la barra de navegación. */
  avatar: string;
  links: {
    github: string;
    linkedin: string;
    cv: string;
  };
}
