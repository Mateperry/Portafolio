import PageMeta from "../components/layout/PageMeta";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Tilt from "../components/ui/Tilt";
import { profile } from "../data/profile";
import AboutPreview from "../features/about/AboutPreview";
import FeaturedProjects from "../features/projects/FeaturedProjects";
import SkillsSection from "../features/skills/SkillsSection";

const HomePage = () => {
  return (
    <>
      <PageMeta />
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-12 pt-12 sm:px-8 md:grid-cols-[1.2fr_1fr] md:pt-20">
        <div>
          <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
            Disponible para trabajar
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-ink sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-xl font-medium text-accent sm:text-2xl">{profile.headline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/proyectos">Ver proyectos</Button>
            <Button to="/contacto" variant="secondary">
              Contactarme
            </Button>
          </div>
        </div>

        <Tilt className="mx-auto w-full max-w-sm md:max-w-none">
        <Card className="overflow-hidden p-2">
          <img
            src={profile.photo}
            srcSet={profile.photoSrcSet}
            sizes="(min-width: 768px) 420px, 384px"
            alt={`Foto de ${profile.name}`}
            width={1024}
            height={1024}
            fetchPriority="high"
            className="aspect-square w-full rounded-md object-cover"
          />
        </Card>
        </Tilt>
      </section>

      <SkillsSection />
      <FeaturedProjects />
      <AboutPreview />
    </>
  );
};

export default HomePage;
