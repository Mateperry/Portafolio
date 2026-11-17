import Modal from "../../components/ui/Modal";
import { profile } from "../../data/profile";
import { LegalSection, LegalUpdated } from "./LegalContent";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyPolicyModal = ({ isOpen, onClose }: LegalModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Política de privacidad">
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-ink-muted">
          Este portafolio personal solo recopila los datos que tú envías en el formulario de contacto.
        </p>
        <LegalSection title="Información que recopilo">
          Tu nombre, tu correo electrónico y el mensaje que escribas en el formulario de contacto.
        </LegalSection>
        <LegalSection title="Uso de la información">
          Uso esos datos únicamente para responder tu mensaje. No los vendo, alquilo ni comparto con fines comerciales.
        </LegalSection>
        <LegalSection title="Servicios de terceros">
          El envío del formulario lo procesa un proveedor de correo electrónico, que solo usa los datos para entregarme el mensaje.
        </LegalSection>
        <LegalSection title="Tus derechos">
          Puedes pedirme que borre tus mensajes escribiéndome a {profile.email}.
        </LegalSection>
        <LegalUpdated date="17 de noviembre de 2026" />
      </div>
    </Modal>
  );
};

export default PrivacyPolicyModal;
