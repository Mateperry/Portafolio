import PageMeta from "../components/layout/PageMeta";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import underConstructionImage from "../assets/images/imagencreando.webp";

const UnderConstructionPage = () => {
  return (
    <>
    <PageMeta title="En construcción" />
    <section className="mx-auto flex min-h-[60vh] max-w-4xl items-center px-5 py-16">
      <Card className="grid w-full items-center gap-8 p-8 sm:p-10 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">Esta sección está en construcción</h1>
          <p className="mt-3 text-ink-muted">Pronto encontrarás aquí contenido nuevo.</p>
          <Button to="/" className="mt-8">
            Volver al inicio
          </Button>
        </div>
        <img
          src={underConstructionImage}
          alt=""
          width={1024}
          height={1024}
          loading="lazy"
          decoding="async"
          className="mx-auto w-full max-w-xs"
        />
      </Card>
    </section>
    </>
  );
};

export default UnderConstructionPage;
