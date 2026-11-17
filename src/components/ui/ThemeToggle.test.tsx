import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetThemeStoreForTests } from "../../lib/useTheme";
import ThemeToggle from "./ThemeToggle";

describe("ThemeToggle / useTheme", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    act(() => resetThemeStoreForTests());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("recorre claro, oscuro y sistema, y lo guarda", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    expect(button).toHaveAccessibleName(/Tema del sistema/);

    await user.click(button);
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(window.localStorage.getItem("theme")).toBe("light");

    await user.click(button);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem("theme")).toBe("dark");

    await user.click(button);
    expect(document.documentElement).not.toHaveAttribute("data-theme");
    expect(window.localStorage.getItem("theme")).toBeNull();
  });

  it("funciona aunque localStorage lance error", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    act(() => resetThemeStoreForTests());

    const user = userEvent.setup();
    render(<ThemeToggle />);
    await user.click(screen.getByRole("button"));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });
});
