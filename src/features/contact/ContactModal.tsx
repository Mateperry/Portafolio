import Modal from "../../components/layout/Modal";
import { profile } from "../../data/profile";
import ContactForm from "./ContactForm";

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Contáctanos">
      <div className="prose max-w-none">
        <p>
          Si tienes alguna pregunta, comentario o propuesta, escríbeme y te responderé lo antes posible.
        </p>
        <ContactForm variant="modal" idPrefix="modal" />
        <div className="mt-6 text-center text-gray-400">
          <p>También puedes escribirme a:</p>
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${profile.email}`} className="text-blue-400 hover:underline">
              {profile.email}
            </a>
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ContactModal;
