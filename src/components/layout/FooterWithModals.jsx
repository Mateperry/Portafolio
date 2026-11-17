import ContactModal from "../../features/contact/ContactModal";
import PrivacyPolicyModal from "../../features/legal/PrivacyPolicyModal";
import TermsModal from "../../features/legal/TermsModal";
import { useModal } from "../../lib/useModal";
import Footer from "./Footer";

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
      <ContactModal isOpen={contact.isOpen} onClose={contact.close} />
    </>
  );
};

export default FooterWithModals;
