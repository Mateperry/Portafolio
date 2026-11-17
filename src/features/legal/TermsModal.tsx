import Modal from "../../components/layout/Modal";

const TermsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Términos y Condiciones">
      <div className="prose max-w-none text-white">
        <p>
          Este sitio es el portafolio personal de Mateo Castro. Al navegarlo aceptas estos términos.
        </p>
        <h3>Contenido</h3>
        <p>
          Los textos, imágenes y descripciones de proyectos son de Mateo Castro, salvo que se indique otra cosa. Puedes compartir los enlaces, pero no reproducir el contenido como propio.
        </p>
        <h3>Proyectos y código</h3>
        <p>
          Los proyectos enlazados tienen su propio repositorio en GitHub y se rigen por la licencia que indique cada uno.
        </p>
        <h3>Enlaces externos</h3>
        <p>Los enlaces a sitios de terceros se ofrecen como referencia; no soy responsable de su contenido.</p>
        <h3>Cambios</h3>
        <p>Estos términos pueden actualizarse en cualquier momento; la fecha de abajo indica la última versión.</p>
        <p className="text-sm text-gray-400 mt-4">Última actualización: 17 de noviembre de 2026</p>
      </div>
    </Modal>
  );
};

export default TermsModal;
