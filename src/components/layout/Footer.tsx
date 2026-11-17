const linkClass =
  "hover:underline rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400";

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenContact: () => void;
}

const Footer = ({ onOpenPrivacy, onOpenTerms, onOpenContact }: FooterProps) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-transparent backdrop-blur-md p-4 w-full shadow-md text-center mt-auto">
      <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-6 text-white">
        <span>© {year} Mateo Castro. Todos los derechos reservados</span>
        <button type="button" onClick={onOpenPrivacy} className={linkClass}>
          Política de privacidad
        </button>
        <button type="button" onClick={onOpenTerms} className={linkClass}>
          Términos y condiciones
        </button>
        <button type="button" onClick={onOpenContact} className={linkClass}>
          Contáctanos
        </button>
      </div>
    </footer>
  );
};

export default Footer;
