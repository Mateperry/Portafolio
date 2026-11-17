import { Component, type ErrorInfo, type ReactNode } from "react";
import { buttonClasses } from "../ui/buttonClasses";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Muestra un mensaje si una página falla al renderizar, en vez de dejar la pantalla en blanco. */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) console.error("Error de render:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Algo salió mal</h1>
        <p className="mt-3 text-ink-muted">Recarga la página o vuelve al inicio.</p>
        {/* Enlace normal (no Link) para recargar la app desde cero */}
        <a href="/" className={buttonClasses("primary", "md", "mt-8")}>
          Volver al inicio
        </a>
      </section>
    );
  }
}

export default ErrorBoundary;
