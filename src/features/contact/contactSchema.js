const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Valida los datos del formulario de contacto.
 * Devuelve { success: true, data } o { success: false, errors: { campo: mensaje } }.
 */
export function validateContact(values) {
  const data = {
    name: String(values.name ?? "").trim(),
    email: String(values.email ?? "").trim(),
    message: String(values.message ?? "").trim(),
  };
  const errors = {};

  if (data.name.length < 2 || data.name.length > 80) {
    errors.name = "Escribe un nombre de 2 a 80 caracteres.";
  }
  if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = "Escribe un correo válido.";
  }
  if (data.message.length < 10 || data.message.length > 2000) {
    errors.message = "El mensaje debe tener entre 10 y 2000 caracteres.";
  }

  return Object.keys(errors).length === 0
    ? { success: true, data }
    : { success: false, errors };
}
