// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createContactHandler, type ApiRequest, type ContactEnv, type SendEmail } from "./contactHandler";

const NOW = 100_000;
const FULL_ENV: ContactEnv = {
  RESEND_API_KEY: "re_test",
  CONTACT_TO_EMAIL: "yo@example.com",
  CONTACT_FROM_EMAIL: "web@example.com",
};

const validBody = {
  name: "Ana",
  email: "ana@example.com",
  message: "Hola, quiero hablar de un proyecto.",
  website: "",
  startedAt: NOW - 10_000,
};

function createResponse() {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(body: unknown) {
      res.body = body;
    },
    setHeader(name: string, value: string) {
      res.headers[name] = value;
    },
  };
  return res;
}

const jsonRequest = (body: unknown, method = "POST"): ApiRequest => ({
  method,
  headers: { "content-type": "application/json; charset=utf-8" },
  body,
});

describe("api/contact", () => {
  let sendEmail: ReturnType<typeof vi.fn<SendEmail>>;
  let env: ContactEnv;
  let logError: ReturnType<typeof vi.fn>;

  const run = async (req: ApiRequest) => {
    const handler = createContactHandler({ sendEmail, env: () => env, now: () => NOW, logError });
    const res = createResponse();
    await handler(req, res);
    return res;
  };

  beforeEach(() => {
    sendEmail = vi.fn<SendEmail>().mockResolvedValue(undefined);
    env = { ...FULL_ENV };
    logError = vi.fn();
  });

  it("responde 405 a métodos distintos de POST", async () => {
    const res = await run(jsonRequest(validBody, "GET"));
    expect(res.statusCode).toBe(405);
    expect(res.headers.Allow).toBe("POST");
  });

  it("responde 415 si no es JSON", async () => {
    const res = await run({ method: "POST", headers: { "content-type": "text/plain" }, body: "hola" });
    expect(res.statusCode).toBe(415);
  });

  it("responde 400 con errores por campo", async () => {
    const res = await run(jsonRequest({ ...validBody, email: "mal", message: "corto" }));
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({
      ok: false,
      errors: {
        email: "Escribe un correo válido.",
        message: "El mensaje debe tener entre 10 y 2000 caracteres.",
      },
    });
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("descarta en silencio el honeypot lleno", async () => {
    const res = await run(jsonRequest({ ...validBody, website: "http://spam" }));
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("descarta en silencio un envío demasiado rápido", async () => {
    const res = await run(jsonRequest({ ...validBody, startedAt: NOW - 500 }));
    expect(res.statusCode).toBe(200);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("responde 500 genérico si faltan variables de entorno", async () => {
    env = { RESEND_API_KEY: "re_test" };
    const res = await run(jsonRequest(validBody));
    expect(res.statusCode).toBe(500);
    expect(JSON.stringify(res.body)).not.toContain("CONTACT_TO_EMAIL");
    expect(logError).toHaveBeenCalledWith(expect.stringContaining("CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL"));
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("responde 502 si Resend falla, sin filtrar detalles internos", async () => {
    sendEmail.mockRejectedValue(new Error("validation_error: re_test inválida"));
    const res = await run(jsonRequest(validBody));
    expect(res.statusCode).toBe(502);
    expect(res.body).toEqual({
      ok: false,
      message: "No pudimos enviar tu mensaje. Escríbeme directo a yo@example.com.",
    });
    expect(JSON.stringify(res.body)).not.toContain("re_test");
  });

  it("envía el correo en texto plano con Reply-To del visitante", async () => {
    const res = await run(jsonRequest({ ...validBody, name: "Ana\r\nBcc: otro@x.com" }));
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    const [apiKey, message] = sendEmail.mock.calls[0];
    expect(apiKey).toBe("re_test");
    expect(message).toMatchObject({
      from: "web@example.com",
      to: "yo@example.com",
      replyTo: "ana@example.com",
    });
    expect(message.subject).not.toMatch(/[\r\n]/);
    expect(message.text).toContain("Hola, quiero hablar de un proyecto.");
  });
});
