import { Component, type ErrorInfo, type ReactNode } from "react";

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
      <section className="text-white py-24 px-6 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Algo salió mal</h1>
        <p className="text-gray-300 mb-8">Recarga la página o vuelve al inicio.</p>
        {/* Enlace normal (no Link) para recargar la app desde cero */}
        <a
          href="/"
          className="px-6 py-3 text-white font-semibold rounded-md bg-purple-600 hover:bg-purple-700 transition"
        >
          Volver al inicio
        </a>
      </section>
    );
  }
}

export default ErrorBoundary;
