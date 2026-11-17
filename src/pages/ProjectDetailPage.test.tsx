import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectDetailPage from "./ProjectDetailPage";

function CurrentPath() {
  return <p data-testid="path">{useLocation().pathname}</p>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/proyecto/:slug"
          element={
            <>
              <ProjectDetailPage />
              <CurrentPath />
            </>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProjectDetailPage", () => {
  it("muestra el proyecto de un slug válido", () => {
    renderAt("/proyecto/deportes");
    expect(screen.getByRole("heading", { level: 1, name: "Página de Deportes" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver demo/ })).toHaveAttribute("href", "https://deports-amrm.vercel.app");
  });

  it("redirige un slug viejo al nuevo", () => {
    renderAt("/proyecto/Comparadormovil");
    expect(screen.getByTestId("path")).toHaveTextContent("/proyecto/comparador-moviles");
    expect(screen.getByRole("heading", { level: 1, name: "Página para comparar móviles" })).toBeInTheDocument();
  });

  it("muestra la 404 si el proyecto no existe", () => {
    renderAt("/proyecto/no-existe");
    expect(screen.getByRole("heading", { level: 1, name: "Página no encontrada" })).toBeInTheDocument();
  });

  it("no muestra Ver demo cuando el proyecto no tiene demo", () => {
    renderAt("/proyecto/crochet-studio");
    expect(screen.getByRole("heading", { level: 1, name: "Crochet Studio" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Ver demo/ })).not.toBeInTheDocument();
  });
});
