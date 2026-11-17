import Modal from "../../components/layout/Modal";

const PrivacyPolicyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Política de Privacidad">
      <div className="prose max-w-none text-white">
        <p>
          Este portafolio personal solo recopila los datos que tú envías en el formulario de contacto.
        </p>
        <h3>Información que recopilo</h3>
        <p>Tu nombre, tu correo electrónico y el mensaje que escribas en el formulario de contacto.</p>
        <h3>Uso de la información</h3>
        <p>Uso esos datos únicamente para responder tu mensaje. No los vendo, alquilo ni comparto con fines comerciales.</p>
        <h3>Servicios de terceros</h3>
        <p>El envío del formulario lo procesa un proveedor de correo electrónico, que solo usa los datos para entregarme el mensaje.</p>
        <h3>Tus derechos</h3>
        <p>Puedes pedirme que borre tus mensajes escribiéndome a castromateo2004@gmail.com.</p>
        <p className="text-sm text-gray-400 mt-4">Última actualización: 17 de noviembre de 2026</p>
      </div>
    </Modal>
  );
};

export default PrivacyPolicyModal;
