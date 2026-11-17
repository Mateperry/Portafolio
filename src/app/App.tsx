import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "../components/layout/ErrorBoundary";
import FooterWithModals from "../components/layout/FooterWithModals";
import Header from "../components/layout/Header";
import ScrollToTop from "../components/layout/ScrollToTop";
import SkipLink from "../components/layout/SkipLink";
import AppRoutes from "./routes";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SkipLink />
      <Header />

      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        <ErrorBoundary>
          <AppRoutes />
        </ErrorBoundary>
      </main>

      <FooterWithModals />
    </BrowserRouter>
  );
}

export default App;
