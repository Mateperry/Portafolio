import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { profile } from "../../data/profile";

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenContact: () => void;
}

const textButton =
  "rounded-full px-2 py-1 text-sm text-ink-muted transition-colors hover:text-ink hover:bg-accent-soft";
const iconLink =
  "inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-ink hover:bg-accent-soft";

const Footer = ({ onOpenPrivacy, onOpenTerms, onOpenContact }: FooterProps) => {
  const year = new Date().getFullYear();

  return (
    <footer className="px-3 pb-4 pt-12 sm:px-4">
      <div className="glass mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 rounded-lg px-5 py-4 md:flex-row">
        <p className="text-sm text-ink-muted">© {year} {profile.name}</p>

        <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-1">
          <button type="button" onClick={onOpenPrivacy} className={textButton}>
            Política de privacidad
          </button>
          <button type="button" onClick={onOpenTerms} className={textButton}>
            Términos
          </button>
          <button type="button" onClick={onOpenContact} className={textButton}>
            Contacto
          </button>
        </nav>

        <div className="flex items-center gap-1">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <FaGithub aria-hidden="true" className="h-4 w-4" />
          </a>
          {profile.links.linkedin && (
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
              <FaLinkedinIn aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label={`Escribir a ${profile.email}`} className={iconLink}>
            <FiMail aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
