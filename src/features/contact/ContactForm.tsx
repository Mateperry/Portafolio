import Button from "../../components/ui/Button";
import { Input, Textarea } from "../../components/ui/Input";
import { useContactForm } from "./useContactForm";

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpwdewja";

/** Formulario de contacto compartido por la página y el modal. */
const ContactForm = ({ idPrefix = "contact" }: { idPrefix?: string }) => {
  const { status, errorMessage, fieldErrors, handleBlur, handleSubmit } = useContactForm({
    endpoint: FORMSPREE_ENDPOINT,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id={`${idPrefix}-name`}
          name="name"
          label="Nombre"
          placeholder="Tu nombre"
          autoComplete="name"
          maxLength={80}
          required
          error={fieldErrors.name}
          onBlur={handleBlur}
        />
        <Input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          label="Correo"
          placeholder="tu@correo.com"
          autoComplete="email"
          maxLength={120}
          required
          error={fieldErrors.email}
          onBlur={handleBlur}
        />
      </div>
      <Textarea
        id={`${idPrefix}-message`}
        name="message"
        label="Mensaje"
        placeholder="¿En qué te puedo ayudar?"
        maxLength={2000}
        required
        error={fieldErrors.message}
        onBlur={handleBlur}
      />

      <Button type="submit" loading={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Enviando..." : "Enviar mensaje"}
      </Button>

      <div aria-live="polite">
        {status === "success" && (
          <p role="status" className="rounded-sm bg-success/10 px-4 py-3 text-sm font-medium text-success">
            ¡Mensaje enviado con éxito! Te responderé pronto.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="rounded-sm bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
