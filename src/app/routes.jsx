import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import PageSkeleton from "../components/layout/PageSkeleton";
import HomePage from "../pages/HomePage";

// La página de inicio se carga de inmediato; el resto bajo demanda
const AboutPage = lazy(() => import("../pages/AboutPage"));
const ContactPage = lazy(() => import("../pages/ContactPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));
const ProjectDetailPage = lazy(() => import("../pages/ProjectDetailPage"));
const ProjectsPage = lazy(() => import("../pages/ProjectsPage"));
const UnderConstructionPage = lazy(() => import("../pages/UnderConstructionPage"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobremi" element={<AboutPage />} />
        <Route path="/proyectos" element={<ProjectsPage />} />
        <Route path="/proyecto/:slug" element={<ProjectDetailPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/creando" element={<UnderConstructionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
