import { Resend } from "resend";
// Extensión .js obligatoria: Vercel ejecuta la función como ESM en Node
import { createContactHandler, type SendEmail } from "./_lib/contactHandler.js";

// Envía el correo con Resend; cualquier error del proveedor se propaga como excepción
const sendWithResend: SendEmail = async (apiKey, message) => {
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send(message);
  if (error) throw new Error(`${error.name}: ${error.message}`);
};

// Función serverless de Vercel: POST /api/contact
export default createContactHandler({
  sendEmail: sendWithResend,
  env: () => ({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  }),
});
