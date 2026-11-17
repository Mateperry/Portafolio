import type { Project } from "./types";
import moviesImage from "../assets/images/pcpeliculas.webp";
import movies640 from "../assets/images/pcpeliculas-640.webp";
import movies1280 from "../assets/images/pcpeliculas-1280.webp";
import sportsImage from "../assets/images/pcdeports.webp";
import sports640 from "../assets/images/pcdeports-640.webp";
import sports1280 from "../assets/images/pcdeports-1280.webp";
import phoneComparatorImage from "../assets/images/pccomparador.webp";
import phoneComparator640 from "../assets/images/pccomparador-640.webp";
import phoneComparator1280 from "../assets/images/pccomparador-1280.webp";

/** srcset de las tres versiones generadas con npm run images:optimize -- --widths=640,1280 */
const srcSet = (small: string, medium: string, large: string) => `${small} 640w, ${medium} 1280w, ${large} 1600w`;

/**
 * Fuente única de los proyectos.
 * stack: keys de src/data/technologies.ts.
 * kind: "fullstack" | "frontend".
 */
export const projects: Project[] = [
  {
    slug: "crochet-studio",
    title: "Crochet Studio",
    summary:
      "Tienda online de amigurumis con catálogo por categorías, carrito y panel de administración.",
    description: [
      "Crochet Studio es una tienda online de amigurumis (muñecos tejidos a mano). Muestra el catálogo por categorías, permite armar un carrito y tiene un panel de administración para gestionar los productos.",
      "El frontend está hecho con React y Vite, con Tailwind CSS para los estilos y React Query para los datos remotos. El backend es Supabase: base de datos PostgreSQL con políticas RLS y funciones RPC, autenticación y almacenamiento de imágenes. Se despliega en Vercel.",
    ],
    highlights: [
      "Catálogo de productos por categorías.",
      "Carrito de compras.",
      "Panel de administración para gestionar productos.",
      "Seguridad a nivel de fila (RLS) en PostgreSQL.",
    ],
    stack: ["react", "vite", "tailwind", "react-query", "supabase", "postgresql", "vercel"],
    kind: "fullstack",
    // Pendiente de Mateo: URL de la demo e imagen del proyecto (no se inventan)
    image: "",
    demoUrl: "",
    repoUrl: "https://github.com/Mateperry/CrochetStudio",
    architecture: [
      "React + React Query (Vercel)",
      "Supabase Auth",
      "PostgreSQL con RLS y funciones RPC",
      "Supabase Storage",
    ],
    featured: true,
  },
  {
    slug: "portafolio",
    title: "Este portafolio",
    summary:
      "Portafolio personal con sistema de diseño propio, tema claro y oscuro, y una API serverless para el formulario de contacto.",
    description: [
      "El sitio que estás viendo. Está hecho con React y TypeScript, con un sistema de diseño de tokens y vidrio esmerilado en Tailwind CSS, y modo claro, oscuro y del sistema.",
      "El formulario de contacto envía a una función serverless propia en Vercel que valida los datos con el mismo esquema zod que usa el navegador, filtra spam sin avisar al bot y entrega el mensaje con Resend. Tiene pruebas con Vitest y CI en GitHub Actions.",
    ],
    highlights: [
      "Validación compartida entre navegador y servidor.",
      "Anti-spam con campo trampa y tiempo mínimo de llenado.",
      "Tema claro, oscuro y del sistema sin parpadeo al recargar.",
      "Accesibilidad: navegación por teclado, foco visible y contraste AA.",
    ],
    stack: ["react", "typescript", "tailwind", "vercel-functions", "zod", "resend", "vitest", "github-actions"],
    kind: "fullstack",
    image: "",
    demoUrl: "",
    repoUrl: "https://github.com/Mateperry/Portafolio",
    architecture: ["React + TypeScript (Vercel)", "Función serverless /api/contact", "Resend"],
    featured: true,
  },
  {
    slug: "peliculas",
    title: "Página de películas",
    summary:
      "Esta página consume la API de The Movie DB para mostrar su catálogo completo de películas. Incluye navegación por secciones temáticas y un motor de búsqueda para acceder rápidamente al contenido deseado.",
    description: [
      "Esta aplicación fue desarrollada con el objetivo de practicar y perfeccionar el consumo de APIs externas utilizando React.js. Se conecta con la API de The Movie DB para mostrar un catálogo dinámico y actualizado de películas, permitiendo al usuario navegar entre categorías, buscar títulos específicos y explorar información detallada de cada película.",
      "La estructura del proyecto está completamente modularizada usando componentes reutilizables como tarjetas de películas, botones, encabezados y formularios. Se utilizó Tailwind CSS para aplicar un diseño moderno, elegante y totalmente responsivo, optimizado tanto para dispositivos móviles como de escritorio.",
      "Incluye una barra de navegación adaptable, un footer con secciones informativas como términos y condiciones, política de privacidad, y un formulario de contacto funcional. El sistema de navegación está implementado con React Router, permitiendo transiciones fluidas entre vistas sin recargar la página.",
      "Este proyecto demuestra la integración de tecnologías modernas como React y Tailwind CSS, y aplica buenas prácticas de desarrollo front-end como separación de lógica, código limpio y reutilización eficiente de componentes.",
    ],
    highlights: [
      "Consumo de API con manejo de estados y errores.",
      "Búsqueda dinámica de películas.",
      "Renderizado de tarjetas de películas con datos en tiempo real.",
      "Paginación automática.",
      "Diseño Mobile First y accesibilidad básica.",
    ],
    stack: ["react", "javascript", "tailwind", "html", "css"],
    kind: "frontend",
    image: moviesImage,
    imageSrcSet: srcSet(movies640, movies1280, moviesImage),
    demoUrl: "https://peliculas-ashy.vercel.app",
    repoUrl: "https://github.com/Mateperry/Peliculas",
    videoUrl: "https://www.youtube.com/watch?v=vragRLCSECA",
    docsUrl: "https://github.com/Mateperry/Peliculas#readme",
    architecture: ["React + React Router (Vercel)", "API de The Movie DB"],
    // Sigue en /proyectos; el inicio destaca los tres proyectos Full Stack
    featured: false,
  },
  {
    slug: "deportes",
    title: "Página de Deportes",
    summary:
      "En la Página Deportes, puedes encontrar historia de deportes como fútbol, baloncesto o F1. Se consumen datos de la API-FOOTBALL.",
    description: [
      "Esta aplicación web fue desarrollada para centralizar información sobre diversos deportes, ofreciendo una experiencia informativa e interactiva. Se conecta con una API especializada (API-FOOTBALL) que provee datos en tiempo real y estadísticas históricas de disciplinas como fútbol, baloncesto y Fórmula 1.",
      "El propósito principal de este proyecto es consolidar habilidades en el consumo de APIs REST con React y presentar los datos de manera organizada y atractiva utilizando Tailwind CSS. La interfaz está diseñada para adaptarse a todo tipo de dispositivos, aplicando principios Mobile First y diseño modular.",
      "Los datos se visualizan mediante tablas, tarjetas y secciones de navegación que facilitan al usuario consultar información por categoría o evento deportivo. La aplicación está estructurada con componentes reutilizables para mantener la escalabilidad del código.",
      "Este proyecto evidencia el uso eficiente de React y Tailwind CSS, así como buenas prácticas en el consumo de servicios externos y presentación visual de datos.",
    ],
    highlights: [
      "Integración con API externa para obtener datos deportivos en tiempo real.",
      "Interfaz modular y organizada con componentes reutilizables.",
      "Diseño responsivo y enfocado en usabilidad.",
      "Navegación fluida entre secciones usando React Router.",
    ],
    stack: ["react", "javascript", "tailwind", "html", "css"],
    kind: "frontend",
    image: sportsImage,
    imageSrcSet: srcSet(sports640, sports1280, sportsImage),
    demoUrl: "https://deports-amrm.vercel.app",
    repoUrl: "https://github.com/Mateperry/deports",
    architecture: ["React + React Router (Vercel)", "API-FOOTBALL"],
    featured: false,
  },
  {
    slug: "comparador-moviles",
    title: "Página para comparar móviles",
    summary:
      "Un comparador de móviles creado en React y Node.js. Este es un proyecto en el cual se utiliza base de datos en MySQL y un backend en Node.",
    description: [
      "Este proyecto permite comparar las especificaciones técnicas de distintos modelos de teléfonos móviles, con el objetivo de ayudar a los usuarios a tomar decisiones informadas antes de realizar una compra. La aplicación está desarrollada con React para el frontend, y utiliza una base de datos propia consultada mediante Node.js y MySQL en el backend.",
      "Se ha implementado una arquitectura cliente-servidor que separa completamente la lógica de presentación del acceso a datos, lo que permite escalar y mantener el proyecto con mayor facilidad. Tailwind CSS fue utilizado para diseñar una interfaz clara, limpia y adaptable a móviles y pantallas de escritorio.",
      "El usuario puede seleccionar hasta 4 modelos diferentes y visualizar sus especificaciones técnicas lado a lado, facilitando una comparación directa de aspectos como batería, pantalla, cámara, almacenamiento, etc.",
      "Este proyecto demuestra integración full-stack utilizando tecnologías modernas, manejo de datos en tiempo real y diseño centrado en la experiencia del usuario.",
    ],
    highlights: [
      "Comparación múltiple de modelos de móviles.",
      "Interfaz dinámica y responsiva.",
      "Backend con API REST construida en Node.js y consultas SQL con MySQL.",
      "Filtrado y selección de modelos desde una base de datos organizada.",
      "Modularización de componentes para visualización y consulta.",
    ],
    stack: ["react", "javascript", "tailwind", "mysql", "node", "html", "css"],
    kind: "fullstack",
    image: phoneComparatorImage,
    imageSrcSet: srcSet(phoneComparator640, phoneComparator1280, phoneComparatorImage),
    demoUrl: "https://front-cel.vercel.app",
    repoUrl: "https://github.com/Mateperry/Front-cel",
    architecture: ["React (Vercel)", "API REST en Node.js", "MySQL"],
    featured: true,
  },
];

/** URLs viejas (con mayúsculas) que deben seguir funcionando. */
export const LEGACY_SLUGS: Record<string, string> = {
  Deportes: "deportes",
  Comparadormovil: "comparador-moviles",
};

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

const KIND_ORDER: Record<Project["kind"], number> = { fullstack: 0, frontend: 1 };

/** Proyectos ordenados: Full Stack primero, luego el orden del arreglo. */
export function getOrderedProjects(): Project[] {
  return [...projects].sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
}

export function getFeaturedProjects(): Project[] {
  return getOrderedProjects().filter((project) => project.featured);
}
