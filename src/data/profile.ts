import type { Profile } from "./types";
import photo from "../assets/images/Mateo.avif";
import photo640 from "../assets/images/Mateo-640.webp";
import avatar from "../assets/images/Mateo-96.webp";

// Datos públicos del perfil. Header, Inicio, Sobre mí y Contacto leen de aquí.
export const profile: Profile = {
  name: "Mateo Castro",
  fullName: "Mateo Castro Useche",
  headline: "Desarrollador Full Stack",
  // Propuesta pendiente de aprobación de Mateo (Fase 6b)
  summary:
    "Construyo aplicaciones web completas: interfaces en React y TypeScript, APIs serverless y bases de datos como PostgreSQL (Supabase) y MySQL.",
  about: [
    "Soy alumno de Ingeniería de Software en la Universidad Manuela Beltrán, entusiasta del aprendizaje constante y el progreso tecnológico. Integro mis estudios formales con una perspectiva de autoaprendizaje, colaborando en proyectos que potencian mis capacidades en front-end, back-end y diseño de sitios web operativos e interactivos.",
    "Me especializo en tecnologías recientes y me pongo al día a través de cursos y certificaciones en programación. Tengo el propósito de crear aplicaciones útiles y centradas en el usuario que hagan una diferencia en el entorno digital.",
    "Además, mi fascinación por la inteligencia artificial y la neurociencia alimenta mi objetivo de fabricar soluciones tecnológicas novedosas que beneficien a las personas.",
  ],
  location: "Cundinamarca, Colombia · Disponible remoto o híbrido",
  email: "castromateo2004@gmail.com",
  photo,
  photoSrcSet: `${photo640} 640w, ${photo} 1024w`,
  avatar,
  links: {
    github: "https://github.com/Mateperry",
    linkedin: "",
    cv: "https://drive.google.com/file/d/1tXaFm_hypzpdSgO2e_MatFUv_0J2a2bd/view",
  },
};
