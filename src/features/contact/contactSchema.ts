import { z } from "zod";

/**
 * Esquema único del formulario de contacto. Lo usan el navegador (useContactForm)
 * y el servidor (api/contact.ts), así la validación es la misma en ambos lados.
 */
export const contactSchema = z.object({
  name: z
    .string({ required_error: "Escribe tu nombre." })
    .trim()
    .min(2, "Escribe un nombre de 2 a 80 caracteres.")
    .max(80, "Escribe un nombre de 2 a 80 caracteres."),
  email: z
    .string({ required_error: "Escribe tu correo." })
    .trim()
    .max(120, "El correo puede tener máximo 120 caracteres.")
    .email("Escribe un correo válido."),
  message: z
    .string({ required_error: "Escribe tu mensaje." })
    .trim()
    .min(10, "El mensaje debe tener entre 10 y 2000 caracteres.")
    .max(2000, "El mensaje debe tener entre 10 y 2000 caracteres."),
  // Trampa para bots: campo oculto que una persona deja vacío
  website: z.string().max(0, "Campo no permitido.").optional().default(""),
  // Momento en que se abrió el formulario (milisegundos)
  startedAt: z.coerce.number({ invalid_type_error: "Falta la marca de tiempo." }).int().nonnegative(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type ContactField = "name" | "email" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValidation =
  | { success: true; data: ContactData }
  | { success: false; errors: ContactErrors };

const VISIBLE_FIELDS: ContactField[] = ["name", "email", "message"];

/** Valida y devuelve un mensaje por campo visible (el primero de cada uno). */
export function validateContact(values: unknown): ContactValidation {
  const result = contactSchema.safeParse(values);
  if (result.success) return { success: true, data: result.data };

  const errors: ContactErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && (VISIBLE_FIELDS as string[]).includes(field)) {
      const key = field as ContactField;
      errors[key] ??= issue.message;
    }
  }
  return { success: false, errors };
}

/** Tiempo mínimo entre abrir el formulario y enviarlo; menos que esto se trata como bot. */
export const MIN_FILL_TIME_MS = 3000;

/** true si el envío parece automático: honeypot lleno o enviado demasiado rápido. */
export function looksLikeSpam(data: Pick<ContactData, "website" | "startedAt">, now = Date.now()): boolean {
  return Boolean(data.website) || now - data.startedAt < MIN_FILL_TIME_MS;
}
