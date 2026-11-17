import { useState, type FocusEvent, type FormEvent } from "react";
import { profile } from "../../data/profile";
import { validateContact, type ContactErrors, type ContactField } from "./contactSchema";

export type ContactStatus = "idle" | "sending" | "success" | "error";

const GENERIC_ERROR = "No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde.";
const NETWORK_ERROR = `No hay conexión o el servicio no respondió. Escríbeme directo a ${profile.email}.`;
const FIELDS: ContactField[] = ["name", "email", "message"];

async function readErrorDetail(response: Response): Promise<string> {
  try {
    const data: unknown = await response.json();
    if (data && typeof data === "object" && "errors" in data && Array.isArray(data.errors)) {
      return data.errors
        .map((err: unknown) => (err && typeof err === "object" && "message" in err ? String(err.message) : ""))
        .filter(Boolean)
        .join(", ");
    }
    return "";
  } catch {
    return "";
  }
}

const isContactField = (name: string): name is ContactField => (FIELDS as string[]).includes(name);

/** Estado, validación en vivo y envío del formulario de contacto. */
export function useContactForm({ endpoint }: { endpoint: string }) {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});

  // Valida un campo al salir de él (solo muestra el error de ese campo)
  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, form } = event.currentTarget;
    if (!form || !isContactField(name)) return;
    const result = validateContact(Object.fromEntries(new FormData(form)));
    const message = result.success ? undefined : result.errors[name];
    setFieldErrors((current) => ({ ...current, [name]: message }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateContact(Object.fromEntries(new FormData(form)));

    if (!result.success) {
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
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const detail = await readErrorDetail(response);
      setErrorMessage(detail || GENERIC_ERROR);
      setStatus("error");
    } catch (error) {
      if (import.meta.env.DEV) console.error("Error al enviar el formulario:", error);
      setErrorMessage(NETWORK_ERROR);
      setStatus("error");
    }
  };

  return { status, errorMessage, fieldErrors, handleBlur, handleSubmit };
}
