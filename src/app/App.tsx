import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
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

      {/* Visitas y Core Web Vitals reales, sin cookies. Se activan en Vercel → Analytics / Speed Insights */}
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}

export default App;
