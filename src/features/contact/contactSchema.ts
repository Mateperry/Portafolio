const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactData {
  name: string;
  email: string;
  message: string;
}

export type ContactField = keyof ContactData;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValidation =
  | { success: true; data: ContactData }
  | { success: false; errors: ContactErrors };

/** Valida los datos del formulario de contacto. */
export function validateContact(values: Record<string, unknown>): ContactValidation {
  const data: ContactData = {
    name: String(values.name ?? "").trim(),
    email: String(values.email ?? "").trim(),
    message: String(values.message ?? "").trim(),
  };
  const errors: ContactErrors = {};

  if (data.name.length < 2 || data.name.length > 80) {
    errors.name = "Escribe un nombre de 2 a 80 caracteres.";
  }
  if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = "Escribe un correo válido.";
  }
  if (data.message.length < 10 || data.message.length > 2000) {
    errors.message = "El mensaje debe tener entre 10 y 2000 caracteres.";
  }

  return Object.keys(errors).length === 0 ? { success: true, data } : { success: false, errors };
}
