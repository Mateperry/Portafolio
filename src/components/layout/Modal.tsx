import type { MouseEvent, ReactNode } from "react";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  // Cierra solo si el clic fue en el fondo, no dentro del contenido
  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="bg-[#252323] rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative"
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-blue-600">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-white hover:text-gray-400 text-3xl font-bold leading-none transition-colors duration-200"
            aria-label="Cerrar"
          >
            &times;
          </button>
        </div>
        <div className="p-4 text-gray-200">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
