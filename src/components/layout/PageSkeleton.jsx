/** Esqueleto mientras carga una página diferida: alto del header + un bloque de contenido. */
const PageSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12" aria-busy="true" aria-label="Cargando página">
      <div className="h-16 rounded-xl bg-white/5 animate-pulse mb-8" />
      <div className="h-96 rounded-xl bg-white/5 animate-pulse" />
    </div>
  );
};

export default PageSkeleton;
