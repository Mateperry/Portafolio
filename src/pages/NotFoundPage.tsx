import PageMeta from "../components/layout/PageMeta";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const NotFoundPage = () => {
  return (
    <>
    <PageMeta title="Página no encontrada" />
    <section className="mx-auto flex min-h-[60vh] max-w-xl items-center px-5 py-16">
      <Card className="w-full p-8 text-center sm:p-10">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Página no encontrada</h1>
        <p className="mt-3 text-ink-muted">La dirección que buscas no existe o fue movida.</p>
        <Button to="/" className="mt-8">
          Volver al inicio
        </Button>
      </Card>
    </section>
    </>
  );
};

export default NotFoundPage;
