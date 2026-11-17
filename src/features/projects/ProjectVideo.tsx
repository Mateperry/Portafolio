import { useState } from "react";
import { FiPlay } from "react-icons/fi";
import { getYoutubeId } from "./youtube";

/** Miniatura que carga el video de YouTube (modo sin cookies) solo al hacer clic. */
const ProjectVideo = ({ url, title }: { url: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  const videoId = getYoutubeId(url);
  if (!videoId) return null;

  return (
    <div className="glass aspect-video w-full overflow-hidden rounded-lg">
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={`Video de ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative h-full w-full"
          aria-label={`Reproducir el video de ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            width={480}
            height={360}
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-ink/20 transition-colors group-hover:bg-ink/30">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink shadow-md">
              <FiPlay aria-hidden="true" className="ml-0.5 h-6 w-6" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

export default ProjectVideo;
