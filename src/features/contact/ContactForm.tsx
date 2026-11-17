import { cn } from "../../lib/cn";
import type { ContactField } from "./contactSchema";
import { useContactForm, type ContactStatus } from "./useContactForm";

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpwdewja";

// Las dos variantes conservan el aspecto que tenían la página y el modal
const VARIANTS = {
  page: {
    form: "bg-[#252323] p-8 rounded-xl shadow-lg space-y-6 max-w-3xl mx-auto",
    grid: "grid md:grid-cols-2 gap-6",
    label: "block text-sm font-medium text-blue-500",
    input:
      "mt-1 block w-full px-4 py-2 bg-[#181818] border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-white",
    labels: { name: "Nombre", email: "Correo", message: "Mensaje" },
    placeholders: { name: "Tu nombre", email: "tu@email.com", message: "¿En qué te puedo ayudar?" },
    rows: 5,
  },
  modal: {
    form: "space-y-4 mt-6",
    grid: "space-y-4",
    label: "block text-sm font-medium text-blue-600",
    input:
      "mt-1 block w-full px-3 py-2 border border-gray-300 bg-[#252323] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm",
    labels: { name: "Nombre:", email: "Correo Electrónico:", message: "Mensaje:" },
    placeholders: {
      name: "Tu nombre completo",
      email: "tu@ejemplo.com",
      message: "Escribe tu mensaje aquí...",
    },
    rows: 4,
  },
};

const BUTTON_TEXT: Record<ContactStatus, string> = {
  idle: "Enviar mensaje",
  sending: "Enviando...",
  success: "¡Enviado!",
  error: "Error al enviar",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-400">
      {message}
    </p>
  );
}

type ContactFormVariant = keyof typeof VARIANTS;

const ContactForm = ({ variant = "page", idPrefix = "contact" }: { variant?: ContactFormVariant; idPrefix?: string }) => {
  const styles = VARIANTS[variant];
  const { status, errorMessage, fieldErrors, handleSubmit } = useContactForm({
    endpoint: FORMSPREE_ENDPOINT,
  });
  const fieldId = (name: ContactField) => `${idPrefix}-${name}`;
  const errorId = (name: ContactField) => `${idPrefix}-${name}-error`;
  const describedBy = (name: ContactField) => (fieldErrors[name] ? errorId(name) : undefined);

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.grid}>
        <div>
          <label htmlFor={fieldId("name")} className={styles.label}>
            {styles.labels.name}
          </label>
          <input
            type="text"
            name="name"
            id={fieldId("name")}
            required
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={describedBy("name")}
            className={styles.input}
            placeholder={styles.placeholders.name}
          />
          <FieldError id={errorId("name")} message={fieldErrors.name} />
        </div>

        <div>
          <label htmlFor={fieldId("email")} className={styles.label}>
            {styles.labels.email}
          </label>
          <input
            type="email"
            name="email"
            id={fieldId("email")}
            required
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={describedBy("email")}
            className={styles.input}
            placeholder={styles.placeholders.email}
          />
          <FieldError id={errorId("email")} message={fieldErrors.email} />
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("message")} className={styles.label}>
          {styles.labels.message}
        </label>
        <textarea
          name="message"
          id={fieldId("message")}
          rows={styles.rows}
          required
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={describedBy("message")}
          className={styles.input}
          placeholder={styles.placeholders.message}
        ></textarea>
        <FieldError id={errorId("message")} message={fieldErrors.message} />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(
          "w-full py-3 px-6 rounded-md font-semibold transition duration-300 text-white",
          status === "success" && "bg-green-600",
          status === "error" && "bg-red-600",
          (status === "idle" || status === "sending") && "bg-blue-600 hover:bg-blue-700",
        )}
      >
        {BUTTON_TEXT[status]}
      </button>

      {status === "success" && (
        <p role="status" className="text-green-400 text-center">
          ¡Mensaje enviado con éxito! Te responderé pronto.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-red-400 text-center">
          {errorMessage}
        </p>
      )}
    </form>
  );
};

export default ContactForm;
