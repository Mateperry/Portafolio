import { motion } from "framer-motion";
import underConstructionImage from "../assets/images/imagencreando.webp";
import { Link } from "react-router-dom";

// Alias con mayúscula: el lint actual no reconoce el uso de motion.div en JSX
const MotionDiv = motion.div;

const UnderConstructionPage = () => {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-white py-12 px-6 md:px-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12 rounded-3xl shadow-xl"
    >
      <div className="max-w-lg w-full text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Esta sección está en construcción</h1>
        <p className="text-gray-300 mb-6 text-base md:text-lg">
          Pronto encontrarás aquí contenido nuevo.
        </p>
        <Link
          to="/"
          className="px-6 py-3 text-white font-semibold rounded-md bg-purple-600 hover:bg-purple-700 transition inline-block text-center"
        >
          Volver al inicio
        </Link>
      </div>

      <div className="w-full max-w-md">
        <img
          src={underConstructionImage}
          alt=""
          width={1024}
          height={1024}
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>
    </MotionDiv>
  );
};

export default UnderConstructionPage;
