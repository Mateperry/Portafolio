import Modal from "../../components/ui/Modal";
import { profile } from "../../data/profile";
import { LegalSection, LegalUpdated } from "./LegalContent";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TermsModal = ({ isOpen, onClose }: LegalModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Términos y condiciones">
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-ink-muted">
          Este sitio es el portafolio personal de {profile.name}. Al navegarlo aceptas estos términos.
        </p>
        <LegalSection title="Contenido">
          Los textos, imágenes y descripciones de proyectos son de {profile.name}, salvo que se indique otra cosa.
          Puedes compartir los enlaces, pero no reproducir el contenido como propio.
        </LegalSection>
        <LegalSection title="Proyectos y código">
          Los proyectos enlazados tienen su propio repositorio en GitHub y se rigen por la licencia que indique cada uno.
        </LegalSection>
        <LegalSection title="Enlaces externos">
          Los enlaces a sitios de terceros se ofrecen como referencia; no soy responsable de su contenido.
        </LegalSection>
        <LegalSection title="Cambios">
          Estos términos pueden actualizarse en cualquier momento; la fecha de abajo indica la última versión.
        </LegalSection>
        <LegalUpdated date="17 de noviembre de 2026" />
      </div>
    </Modal>
  );
};

export default TermsModal;
