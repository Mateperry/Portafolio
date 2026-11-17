import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import ScrollToTop from "../components/layout/ScrollToTop";
import ContactModal from "../features/contact/ContactModal";
import PrivacyPolicyModal from "../features/legal/PrivacyPolicyModal";
import TermsModal from "../features/legal/TermsModal";
import AppRoutes from "./routes";

function App() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />

      <main>
        <AppRoutes />
      </main>

      <Footer
        onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
        onOpenTerms={() => setIsTermsModalOpen(true)}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      <PrivacyPolicyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
      <TermsModal isOpen={isTermsModalOpen} onClose={() => setIsTermsModalOpen(false)} />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </BrowserRouter>
  );
}

export default App;
