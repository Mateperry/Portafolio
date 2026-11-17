import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="text-white py-24 px-6 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Página no encontrada</h1>
      <p className="text-gray-300 mb-8 max-w-md">
        La dirección que buscas no existe o fue movida.
      </p>
      <Link
        to="/"
        className="px-6 py-3 text-white font-semibold rounded-md bg-purple-600 hover:bg-purple-700 transition"
      >
        Volver al inicio
      </Link>
    </section>
  );
};

export default NotFoundPage;
