import { describe, expect, it } from "vitest";
import { looksLikeSpam, MIN_FILL_TIME_MS, validateContact } from "./contactSchema";

const valid = {
  name: "Ana Gómez",
  email: "ana@example.com",
  message: "Hola, me interesa tu perfil para un proyecto.",
  website: "",
  startedAt: 1_000,
};

describe("validateContact", () => {
  it("acepta datos válidos y recorta espacios", () => {
    const result = validateContact({ ...valid, name: "  Ana  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Ana");
  });

  it.each([
    ["name", "A", "Escribe un nombre de 2 a 80 caracteres."],
    ["name", "x".repeat(81), "Escribe un nombre de 2 a 80 caracteres."],
    ["email", "no-es-correo", "Escribe un correo válido."],
    ["email", `${"a".repeat(115)}@x.com`, "El correo puede tener máximo 120 caracteres."],
    ["message", "corto", "El mensaje debe tener entre 10 y 2000 caracteres."],
    ["message", "x".repeat(2001), "El mensaje debe tener entre 10 y 2000 caracteres."],
  ])("rechaza %s inválido", (field, value, message) => {
    const result = validateContact({ ...valid, [field]: value });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.errors[field as "name"]).toBe(message);
  });

  it("pide los campos que faltan", () => {
    const result = validateContact({ startedAt: 1 });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name"]);
    }
  });

  it("falla sin errores visibles si el honeypot viene lleno", () => {
    const result = validateContact({ ...valid, website: "http://spam.example" });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.errors).toEqual({});
  });

  it("acepta startedAt como texto numérico", () => {
    expect(validateContact({ ...valid, startedAt: "1234" }).success).toBe(true);
  });
});

describe("looksLikeSpam", () => {
  it("marca el honeypot lleno", () => {
    expect(looksLikeSpam({ website: "x", startedAt: 0 }, 10_000)).toBe(true);
  });

  it("marca envíos más rápidos que el mínimo", () => {
    expect(looksLikeSpam({ website: "", startedAt: 10_000 }, 10_000 + MIN_FILL_TIME_MS - 1)).toBe(true);
  });

  it("deja pasar un envío normal", () => {
    expect(looksLikeSpam({ website: "", startedAt: 10_000 }, 10_000 + MIN_FILL_TIME_MS)).toBe(false);
  });
});
