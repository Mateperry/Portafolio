import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { LEVEL_LABELS, technologies } from "../../data/technologies";
import { profile } from "../../data/profile";
import { cn } from "../../lib/cn";
import type { TechLevel, Technology } from "../../data/types";

const skills = technologies.filter((tech) => tech.description);

const LevelBadge = ({ level, className }: { level: TechLevel; className?: string }) => (
  <span
    className={cn(
      "inline-block px-2 py-0.5 text-xs font-semibold rounded-full text-black",
      level === "learning" ? "bg-yellow-500" : "bg-green-500",
      className,
    )}
  >
    {LEVEL_LABELS[level]}
  </span>
);

const SkillHeader = ({ tech, titleClass, authorClass }: { tech: Technology; titleClass: string; authorClass: string }) => {
  const Icon = tech.icon;
  return (
    <div className="flex items-center gap-3">
      <Icon className="text-gray-200 text-3xl" aria-hidden="true" />
      <div>
        <h3 className={titleClass}>{tech.label}</h3>
        <p className={authorClass}>@{profile.name}</p>
      </div>
    </div>
  );
};

const SkillsSection = () => {
  return (
    <section className="w-full px-4 py-16 text-white">
      <h2 className="text-3xl font-bold text-center mb-10">Lenguajes y Tecnologías</h2>

      {/* Slider para móviles */}
      <div className="block md:hidden">
        <Swiper spaceBetween={16} slidesPerView={1} pagination={false}>
          {skills.map((tech) => (
            <SwiperSlide key={tech.key}>
              <div className="bg-neutral-800 rounded-xl shadow-md w-11/12 mx-auto h-48 px-4 py-4 flex flex-col justify-between">
                <SkillHeader
                  tech={tech}
                  titleClass="text-base font-semibold"
                  authorClass="text-xs text-gray-400"
                />
                <p className="text-gray-300 text-sm mt-2">{tech.description}</p>
                <LevelBadge level={tech.level} className="mt-2 self-start" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Grid para pantallas grandes */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {skills.map((tech) => (
          <div
            key={tech.key}
            className="bg-neutral-800 rounded-xl p-5 shadow-md hover:scale-105 transition-all duration-300"
          >
            <div className="mb-4">
              <SkillHeader
                tech={tech}
                titleClass="text-lg font-semibold"
                authorClass="text-sm text-gray-400"
              />
            </div>
            <p className="text-gray-300 text-sm">{tech.description}</p>
            <LevelBadge level={tech.level} className="mt-3" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
