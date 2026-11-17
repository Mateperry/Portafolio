import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Reveal from "../../components/ui/Reveal";
import Section from "../../components/ui/Section";
import { profile } from "../../data/profile";

const AboutPreview = () => {
  return (
    <Section id="sobre-mi" eyebrow="Sobre mí" title={profile.fullName}>
      <Reveal>
        <Card variant="solid" className="max-w-3xl p-6 sm:p-8">
          <div className="space-y-3 text-base leading-relaxed text-ink-muted">
            {profile.about.slice(0, 2).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            to="/sobremi"
            className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            Conocer más <FiArrowRight aria-hidden="true" />
          </Link>
        </Card>
      </Reveal>
    </Section>
  );
};

export default AboutPreview;
