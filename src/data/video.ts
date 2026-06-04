// Maps an intro-video share URL to an embeddable iframe src.
// Handles the providers present in the scraped VA data (Loom, YouTube,
// Vimeo, Streamable); anything else falls back to a plain link so the
// section degrades gracefully instead of rendering a broken frame.

export type VideoProvider = 'loom' | 'youtube' | 'vimeo' | 'streamable' | 'other';

export interface VideoEmbed {
  kind: 'iframe' | 'link';
  src: string; // iframe src (kind=iframe) or external href (kind=link)
  provider: VideoProvider;
}

export function introVideoEmbed(rawUrl: string): VideoEmbed {
  const url = rawUrl.trim();

  const loom = url.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
  if (loom) {
    return { kind: 'iframe', src: `https://www.loom.com/embed/${loom[1]}`, provider: 'loom' };
  }

  const yt =
    url.match(/youtube\.com\/watch\?(?:[^#]*&)?v=([a-zA-Z0-9_-]+)/) ||
    url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/) ||
    url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/) ||
    url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
  if (yt) {
    return { kind: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}`, provider: 'youtube' };
  }

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/);
  if (vimeo) {
    // Unlisted videos need the privacy hash (?h=) to embed.
    const src = vimeo[2]
      ? `https://player.vimeo.com/video/${vimeo[1]}?h=${vimeo[2]}`
      : `https://player.vimeo.com/video/${vimeo[1]}`;
    return { kind: 'iframe', src, provider: 'vimeo' };
  }

  const streamable = url.match(/streamable\.com\/(?:e\/)?([a-zA-Z0-9]+)/);
  if (streamable) {
    return { kind: 'iframe', src: `https://streamable.com/e/${streamable[1]}`, provider: 'streamable' };
  }

  return { kind: 'link', src: url, provider: 'other' };
}
