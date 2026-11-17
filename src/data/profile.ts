import type { Profile } from "./types";
import photo from "../assets/images/Mateo.avif";

// Datos públicos del perfil. Header, Inicio, Sobre mí y Contacto leen de aquí.
export const profile: Profile = {
  name: "Mateo Castro",
  fullName: "Mateo Castro Useche",
  headline: "Desarrollador Full Stack",
  summary:
    "Apasionado por crear experiencias interactivas con tecnologías modernas. Me encanta construir interfaces intuitivas, limpias y potentes.",
  location: "Cundinamarca, Colombia · Disponible remoto o híbrido",
  email: "castromateo2004@gmail.com",
  photo,
  links: {
    github: "https://github.com/Mateperry",
    linkedin: "",
    cv: "https://drive.google.com/file/d/1tXaFm_hypzpdSgO2e_MatFUv_0J2a2bd/view",
  },
};
