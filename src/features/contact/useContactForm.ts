import { useState, type FocusEvent, type FormEvent } from "react";
import { profile } from "../../data/profile";
import { validateContact, type ContactErrors, type ContactField } from "./contactSchema";

export type ContactStatus = "idle" | "sending" | "success" | "error";

export const CONTACT_ENDPOINT = "/api/contact";

const GENERIC_ERROR = "No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde.";
const NETWORK_ERROR = `No hay conexión o el servicio no respondió. Escríbeme directo a ${profile.email}.`;
const FIELDS: ContactField[] = ["name", "email", "message"];

interface ApiReply {
  ok?: boolean;
  message?: string;
  errors?: ContactErrors;
}

async function readReply(response: Response): Promise<ApiReply> {
  try {
    const data: unknown = await response.json();
    return data && typeof data === "object" ? (data as ApiReply) : {};
  } catch {
    return {};
  }
}

const isContactField = (name: string): name is ContactField => (FIELDS as string[]).includes(name);

/** Estado, validación en vivo y envío del formulario de contacto a la API propia. */
export function useContactForm({ endpoint = CONTACT_ENDPOINT }: { endpoint?: string } = {}) {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  // Momento en que se abrió el formulario: el servidor descarta envíos de menos de 3 s
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const readValues = (form: HTMLFormElement) => ({ ...Object.fromEntries(new FormData(form)), startedAt });

  // Valida un campo al salir de él (solo muestra el error de ese campo)
  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, form } = event.currentTarget;
    if (!form || !isContactField(name)) return;
    const result = validateContact(readValues(form));
    const message = result.success ? undefined : result.errors[name];
    setFieldErrors((current) => ({ ...current, [name]: message }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readValues(form);
    const result = validateContact(values);

    if (!result.success && Object.keys(result.errors).length > 0) {
      setFieldErrors(result.errors);
      setErrorMessage("Revisa los campos marcados.");
      setStatus("error");
      return;
    }

    setFieldErrors({});
    setErrorMessage("");
    setStatus("sending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      const reply = await readReply(response);

      if (response.ok && reply.ok !== false) {
        setStatus("success");
        form.reset();
        setStartedAt(Date.now());
        return;
      }

      if (reply.errors && Object.keys(reply.errors).length > 0) {
        setFieldErrors(reply.errors);
        setErrorMessage("Revisa los campos marcados.");
      } else {
        setErrorMessage(reply.message || GENERIC_ERROR);
      }
      setStatus("error");
    } catch (error) {
      if (import.meta.env.DEV) console.error("Error al enviar el formulario:", error);
      setErrorMessage(NETWORK_ERROR);
      setStatus("error");
    }
  };

  return { status, errorMessage, fieldErrors, handleBlur, handleSubmit };
}
