import { Route, Routes } from "react-router-dom";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import ProjectDetailPage from "../pages/ProjectDetailPage";
import ProjectsPage from "../pages/ProjectsPage";
import UnderConstructionPage from "../pages/UnderConstructionPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sobremi" element={<AboutPage />} />
      <Route path="/proyectos" element={<ProjectsPage />} />
      <Route path="/proyecto/:slug" element={<ProjectDetailPage />} />
      <Route path="/contacto" element={<ContactPage />} />
      <Route path="/creando" element={<UnderConstructionPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
