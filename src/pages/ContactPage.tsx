import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiFileText, FiMail } from "react-icons/fi";
import PageMeta from "../components/layout/PageMeta";
import Card from "../components/ui/Card";
import Section from "../components/ui/Section";
import { profile } from "../data/profile";
import ContactForm from "../features/contact/ContactForm";

const linkClass =
  "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-ink transition-colors hover:bg-accent-soft";

const ContactPage = () => {
  return (
    <>
    <PageMeta title="Contacto" description={`Escríbele a ${profile.name} sobre un proyecto o una vacante.`} />
    <Section
      as="h1"
      eyebrow="Contacto"
      title="¿Hablamos?"
      subtitle="Si tienes un proyecto, una vacante o simplemente quieres saludar, escríbeme."
    >
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card variant="solid" className="p-6 sm:p-8">
          <ContactForm idPrefix="contact" />
        </Card>

        <Card className="h-fit p-4">
          <h2 className="px-3 pb-2 pt-1 font-mono text-xs uppercase tracking-widest text-accent">Otros canales</h2>
          <ul className="space-y-1">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                <FiMail aria-hidden="true" className="h-4 w-4 text-ink-muted" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <FaGithub aria-hidden="true" className="h-4 w-4 text-ink-muted" /> GitHub
              </a>
            </li>
            {profile.links.linkedin && (
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <FaLinkedinIn aria-hidden="true" className="h-4 w-4 text-ink-muted" /> LinkedIn
                </a>
              </li>
            )}
            <li>
              <a href={profile.links.cv} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <FiFileText aria-hidden="true" className="h-4 w-4 text-ink-muted" /> Hoja de vida (CV)
              </a>
            </li>
          </ul>
          <p className="mt-3 border-t border-line px-3 pt-3 text-xs text-ink-muted">{profile.location}</p>
        </Card>
      </div>
    </Section>
    </>
  );
};

export default ContactPage;
