import { useState } from "react";
import { profile } from "../../data/profile";
import { validateContact } from "./contactSchema";

const GENERIC_ERROR = "No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde.";
const NETWORK_ERROR = `No hay conexión o el servicio no respondió. Escríbeme directo a ${profile.email}.`;

async function readErrorDetail(response) {
  try {
    const data = await response.json();
    return Array.isArray(data.errors) ? data.errors.map((err) => err.message).join(", ") : "";
  } catch {
    return "";
  }
}

/**
 * Estado y envío del formulario de contacto.
 * status: "idle" | "sending" | "success" | "error".
 */
export function useContactForm({ endpoint }) {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const result = validateContact(values);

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

  return { status, errorMessage, fieldErrors, handleSubmit };
}
