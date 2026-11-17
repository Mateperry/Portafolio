import { Link } from "react-router-dom";
import { getFeaturedProjects } from "../../data/projects";
import { cn } from "../../lib/cn";
import TechBadge from "./TechBadge";

const FeaturedProjects = () => {
  const featured = getFeaturedProjects();

  return (
    <section className="w-full px-4 md:px-6 py-16 text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12">
          Principales proyectos 🚀
        </h2>

        <div className="space-y-16">
          {featured.map((project, index) => (
            <div
              key={project.slug}
              className={cn(
                "flex flex-col items-center gap-6 bg-neutral-800 rounded-xl overflow-hidden shadow-md",
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row",
              )}
            >
              <div className="w-full md:w-1/2">
                <img
                  src={project.image}
                  alt={project.title}
                  width={1600}
                  height={975}
                  loading="lazy"
                  decoding="async"
                  className="w-10/12 h-auto mx-10 object-cover my-9"
                />
              </div>

              <div className="w-full md:w-1/2 p-6 sm:p-8 space-y-4">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">{project.title}</h3>
                <p className="text-sm sm:text-base text-gray-200">{project.summary}</p>

                <div className="flex flex-wrap gap-3 mt-4">
                  {project.stack.map((key) => (
                    <TechBadge key={key} techKey={key} />
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  <Link
                    to={`/proyecto/${project.slug}`}
                    className="px-4 py-2 bg-black text-white text-sm rounded hover:opacity-90"
                  >
                    Ver proyecto
                  </Link>
                  <Link
                    to="/proyectos"
                    className="px-4 py-2 bg-gray-100 text-black text-sm rounded hover:opacity-90"
                  >
                    Ver otros proyectos
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/proyectos"
            className="px-6 py-3 bg-white text-black rounded-full font-medium hover:opacity-90"
          >
            Ver más proyectos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
