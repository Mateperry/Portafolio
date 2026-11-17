import { useState } from 'react';
import Modal from './Modal';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwdewja';
const inputClass =
  'mt-1 block w-full px-3 py-2 border border-gray-300 bg-[#252323] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm';

const ContactUsModal = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        return;
      }

      let detail = '';
      try {
        const data = await response.json();
        detail = data.errors ? data.errors.map((err) => err.message).join(', ') : '';
      } catch {
        detail = '';
      }
      setErrorMessage(detail || 'Ha ocurrido un error inesperado. Inténtalo de nuevo más tarde.');
      setStatus('error');
    } catch (error) {
      if (import.meta.env.DEV) console.error('Error al enviar el formulario:', error);
      setErrorMessage('No se pudo enviar el mensaje. Escríbeme directo a castromateo2004@gmail.com.');
      setStatus('error');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Contáctanos">
      <div className="prose max-w-none">
        <p>
          Si tienes alguna pregunta, comentario o propuesta, escríbeme y te responderé lo antes posible.
        </p>
        <form className="space-y-4 mt-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="modal-name" className="block text-sm font-medium text-blue-600">Nombre:</label>
            <input type="text" id="modal-name" name="name" className={inputClass} placeholder="Tu nombre completo" required />
          </div>
          <div>
            <label htmlFor="modal-email" className="block text-sm font-medium text-blue-600">Correo Electrónico:</label>
            <input type="email" id="modal-email" name="email" className={inputClass} placeholder="tu@ejemplo.com" required />
          </div>
          <div>
            <label htmlFor="modal-message" className="block text-sm font-medium text-blue-600">Mensaje:</label>
            <textarea id="modal-message" name="message" rows="4" className={inputClass} placeholder="Escribe tu mensaje aquí..." required></textarea>
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70"
          >
            {status === 'sending' ? 'Enviando...' : 'Enviar Mensaje'}
          </button>
          {status === 'success' && (
            <p role="status" className="text-green-400 text-center">¡Mensaje enviado con éxito! Te responderé pronto.</p>
          )}
          {status === 'error' && (
            <p role="alert" className="text-red-400 text-center">{errorMessage}</p>
          )}
        </form>
        <div className="mt-6 text-center text-gray-400">
          <p>También puedes escribirme a:</p>
          <p><strong>Email:</strong> <a href="mailto:castromateo2004@gmail.com" className="text-blue-400 hover:underline">castromateo2004@gmail.com</a></p>
        </div>
      </div>
    </Modal>
  );
};

export default ContactUsModal;
