import Modal from "../../components/ui/Modal";
import { profile } from "../../data/profile";
import ContactForm from "./ContactForm";

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Contacto">
      <p className="mb-5 text-sm text-ink-muted">
        Si tienes alguna pregunta, comentario o propuesta, escríbeme y te responderé lo antes posible.
      </p>
      <ContactForm variant="modal" idPrefix="modal" />
      <p className="mt-5 text-center text-sm text-ink-muted">
        También puedes escribirme a{" "}
        <a href={`mailto:${profile.email}`} className="font-medium text-accent underline-offset-4 hover:underline">
          {profile.email}
        </a>
      </p>
    </Modal>
  );
};

export default ContactModal;
