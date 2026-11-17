import Skeleton from "../ui/Skeleton";

/** Esqueleto mientras carga una página diferida: un título y un bloque de contenido. */
const PageSkeleton = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8" aria-busy="true" aria-label="Cargando página">
      <Skeleton className="mb-4 h-4 w-24" />
      <Skeleton className="mb-10 h-10 w-2/3 max-w-md" />
      <Skeleton className="h-80 w-full rounded-lg" />
    </div>
  );
};

export default PageSkeleton;
