const YOUTUBE_ID = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/)|youtu\.be\/)([\w-]{11})/;

/** Extrae el id de un enlace de YouTube o devuelve null si no es válido. */
export function getYoutubeId(url: string | undefined): string | null {
  if (!url) return null;
  const match = url.match(YOUTUBE_ID);
  return match ? match[1] : null;
}
