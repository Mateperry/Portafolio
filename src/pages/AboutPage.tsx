import PageMeta from "../components/layout/PageMeta";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import Section from "../components/ui/Section";
import { profile } from "../data/profile";
import { technologies } from "../data/technologies";

// Línea de tiempo sin fechas: solo lo que el perfil ya contaba
const TIMELINE = [
  {
    title: "Ingeniería de Software",
    place: "Universidad Manuela Beltrán",
    detail: "En curso.",
  },
  {
    title: "Atención al cliente",
    place: "Experiencia laboral",
    detail: "Fortaleció mi empatía, organización y capacidad de resolver problemas.",
  },
  {
    title: "Proyectos personales",
    place: "Autoaprendizaje",
    detail:
      "Sistemas de conversión de unidades, calculadoras científicas, componentes interactivos en React y clones funcionales como Netflix UI.",
  },
];

const INTERESTS = [
  "Inteligencia artificial y neurociencia: sueño con crear una IA personalizada para cada persona.",
  "Diseño UX/UI.",
  "Fútbol y baloncesto, videojuegos y documentales de ciencia.",
];

const learning = technologies.filter((tech) => tech.level === "learning");

const AboutPage = () => {
  return (
    <>
      <PageMeta title="Sobre mí" description={`Conoce a ${profile.fullName}: formación, experiencia y lo que está aprendiendo.`} />
      <Section as="h1" eyebrow="Sobre mí" title={profile.fullName} subtitle={profile.headline}>
        <div className="grid items-start gap-8 md:grid-cols-[280px_1fr]">
          <Card className="mx-auto w-full max-w-[280px] overflow-hidden p-2">
            <img
              src={profile.photo}
              srcSet={profile.photoSrcSet}
              sizes="280px"
              alt={`Foto de ${profile.name}`}
              width={1024}
              height={1024}
              className="aspect-square w-full rounded-md object-cover"
            />
          </Card>
          <Card variant="solid" className="p-6 sm:p-8">
            <div className="space-y-4 leading-relaxed text-ink-muted">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                <span className="font-medium text-ink">Objetivo profesional: </span>
                crear aplicaciones accesibles, intuitivas y potentes que marquen una diferencia positiva en la vida de
                los usuarios.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={profile.links.cv} target="_blank" rel="noopener noreferrer">
                Ver CV
              </Button>
              <Button href={profile.links.github} target="_blank" rel="noopener noreferrer" variant="secondary">
                GitHub
              </Button>
            </div>
          </Card>
        </div>
      </Section>

      <Section title="Formación y experiencia" className="pt-0 md:pt-0">
        <ol className="relative space-y-6 border-l border-line pl-6">
          {TIMELINE.map((item) => (
            <li key={item.title} className="relative">
              <span aria-hidden="true" className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-bg bg-accent" />
              <h3 className="font-semibold text-ink">{item.title}</h3>
              <p className="font-mono text-xs text-ink-muted">{item.place}</p>
              <p className="mt-1 text-sm text-ink-muted">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Qué estoy aprendiendo" className="pt-0 md:pt-0">
        <ul className="flex flex-wrap gap-2">
          {learning.map((tech) => (
            <li key={tech.key}>
              <Chip icon={tech.icon}>{tech.label}</Chip>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Intereses" className="pt-0 md:pt-0">
        <Card className="p-6">
          <ul className="list-disc space-y-2 pl-5 text-ink-muted">
            {INTERESTS.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm italic text-ink-muted">
            “Aprender no es una opción, es mi estilo de vida. Cada línea de código es una oportunidad de mejorar.”
          </p>
        </Card>
      </Section>
    </>
  );
};

export default AboutPage;
