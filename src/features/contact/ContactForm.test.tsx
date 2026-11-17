import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactForm from "./ContactForm";

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Nombre"), "Ana Gómez");
  await user.type(screen.getByLabelText("Correo"), "ana@example.com");
  await user.type(screen.getByLabelText("Mensaje"), "Hola, me interesa tu perfil.");
}

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

describe("ContactForm", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("muestra el error de un campo al salir de él", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText("Correo"), "no-es-correo");
    await user.tab();
    expect(await screen.findByText("Escribe un correo válido.")).toBeInTheDocument();
    expect(screen.getByLabelText("Correo")).toHaveAttribute("aria-invalid", "true");
  });

  it("no envía si hay errores y los muestra todos", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Revisa los campos marcados.");
    expect(screen.getByText("Escribe un nombre de 2 a 80 caracteres.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("muestra el estado de envío y luego el éxito", async () => {
    let resolveFetch: (value: Response) => void = () => undefined;
    const fetchMock = vi.fn(() => new Promise<Response>((resolve) => (resolveFetch = resolve)));
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(screen.getByRole("button", { name: /Enviando/ })).toBeDisabled();
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/contact");
    const payload = JSON.parse(String(init.body));
    expect(payload).toMatchObject({ name: "Ana Gómez", email: "ana@example.com", website: "" });
    expect(typeof payload.startedAt).toBe("number");

    resolveFetch(jsonResponse(200, { ok: true }));
    expect(await screen.findByRole("status")).toHaveTextContent("¡Mensaje enviado con éxito!");
    expect(screen.getByLabelText("Nombre")).toHaveValue("");
  });

  it("muestra los errores por campo que devuelve el servidor", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse(400, { ok: false, errors: { email: "Correo rechazado." } })),
    );
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(await screen.findByText("Correo rechazado.")).toBeInTheDocument();
  });

  it("ofrece el correo si falla la red", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Escríbeme directo a castromateo2004@gmail.com"),
    );
  });
});
