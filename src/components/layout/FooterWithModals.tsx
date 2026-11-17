import { lazy, Suspense } from "react";
import PrivacyPolicyModal from "../../features/legal/PrivacyPolicyModal";
import TermsModal from "../../features/legal/TermsModal";
import { useModal } from "../../lib/useModal";
import Footer from "./Footer";

// El formulario trae zod: se descarga solo cuando el visitante abre el modal
const ContactModal = lazy(() => import("../../features/contact/ContactModal"));

/** Footer junto con los tres modales que abre. */
const FooterWithModals = () => {
  const privacy = useModal();
  const terms = useModal();
  const contact = useModal();

  return (
    <>
      <Footer onOpenPrivacy={privacy.open} onOpenTerms={terms.open} onOpenContact={contact.open} />
      <PrivacyPolicyModal isOpen={privacy.isOpen} onClose={privacy.close} />
      <TermsModal isOpen={terms.isOpen} onClose={terms.close} />
      {contact.isOpen && (
        <Suspense fallback={null}>
          <ContactModal isOpen onClose={contact.close} />
        </Suspense>
      )}
    </>
  );
};

export default FooterWithModals;
