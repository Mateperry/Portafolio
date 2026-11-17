import { looksLikeSpam, validateContact, type ContactData } from "../../src/features/contact/contactSchema.js";

/** Subconjunto de la petición/respuesta de Vercel que usa el handler (facilita las pruebas). */
export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): void;
  setHeader(name: string, value: string): void;
}

export interface ContactEnv {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export interface EmailMessage {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}

export type SendEmail = (apiKey: string, message: EmailMessage) => Promise<void>;

export interface ContactHandlerDeps {
  sendEmail: SendEmail;
  env: () => ContactEnv;
  now?: () => number;
  logError?: (message: string, detail?: unknown) => void;
}

const GENERIC_SERVER_ERROR = "No pudimos procesar tu mensaje en este momento. Inténtalo más tarde.";

function headerValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

/** Quita saltos de línea para que el nombre no rompa el asunto del correo. */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildEmail(data: ContactData, env: Required<ContactEnv>): EmailMessage {
  return {
    from: env.CONTACT_FROM_EMAIL,
    to: env.CONTACT_TO_EMAIL,
    replyTo: data.email,
    subject: `Nuevo mensaje del portafolio: ${singleLine(data.name)}`,
    // Texto plano: el contenido del visitante nunca se interpreta como HTML
    text: [`Nombre: ${singleLine(data.name)}`, `Correo: ${data.email}`, "", data.message].join("\n"),
  };
}

function hasHiddenFieldFilled(body: unknown): boolean {
  if (!body || typeof body !== "object" || !("website" in body)) return false;
  const website = (body as { website?: unknown }).website;
  return typeof website === "string" ? website.trim() !== "" : website !== undefined && website !== null;
}

/** Crea el handler de /api/contact con sus dependencias (correo, variables, reloj). */
export function createContactHandler({ sendEmail, env, now = Date.now, logError = console.error }: ContactHandlerDeps) {
  return async function handler(req: ApiRequest, res: ApiResponse) {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      res.status(405).json({ ok: false, message: "Método no permitido." });
      return;
    }

    const contentType = headerValue(req.headers["content-type"]).toLowerCase();
    if (!contentType.startsWith("application/json")) {
      res.status(415).json({ ok: false, message: "El contenido debe enviarse como JSON." });
      return;
    }

    // Anti-spam: al bot se le responde éxito sin enviar nada para no darle pistas
    if (hasHiddenFieldFilled(req.body)) {
      res.status(200).json({ ok: true });
      return;
    }

    const result = validateContact(req.body);
    if (!result.success) {
      if (Object.keys(result.errors).length === 0) {
        // Solo fallaron los campos ocultos (marca de tiempo): se trata como bot
        res.status(200).json({ ok: true });
        return;
      }
      res.status(400).json({ ok: false, errors: result.errors });
      return;
    }

    if (looksLikeSpam(result.data, now())) {
      res.status(200).json({ ok: true });
      return;
    }

    const config = env();
    const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = config;
    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
      const missing = Object.entries({ RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL })
        .filter(([, value]) => !value)
        .map(([name]) => name);
      logError(`[api/contact] Faltan variables de entorno: ${missing.join(", ")}`);
      res.status(500).json({ ok: false, message: GENERIC_SERVER_ERROR });
      return;
    }

    try {
      await sendEmail(
        RESEND_API_KEY,
        buildEmail(result.data, { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL }),
      );
    } catch (error) {
      logError("[api/contact] El proveedor de correo falló", error);
      res.status(502).json({
        ok: false,
        message: `No pudimos enviar tu mensaje. Escríbeme directo a ${CONTACT_TO_EMAIL}.`,
      });
      return;
    }

    res.status(200).json({ ok: true });
  };
}
