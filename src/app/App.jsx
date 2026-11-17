import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "../components/layout/ErrorBoundary";
import FooterWithModals from "../components/layout/FooterWithModals";
import Header from "../components/layout/Header";
import ScrollToTop from "../components/layout/ScrollToTop";
import AppRoutes from "./routes";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />

      <main>
        <ErrorBoundary>
          <AppRoutes />
        </ErrorBoundary>
      </main>

      <FooterWithModals />
    </BrowserRouter>
  );
}

export default App;
