"use client";

import { useState } from "react";

// Click-to-load YouTube embed for the Verana introduction video. The poster
// frame is served from this site, so no request leaves for YouTube until the
// visitor actually presses play; the iframe then loads via the no-cookie host.
const VIDEO_ID = "qymbOJ753aw";
const VIDEO_TITLE = "Verana Introduction";

export default function IntroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-aubergine">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
          title={VIDEO_TITLE}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="video group"
        >
          <picture>
            <source
              type="image/avif"
              srcSet="/images/home/arcade-960.avif 960w, /images/home/arcade-1600.avif 1600w"
              sizes="(min-width: 64rem) 60vw, 100vw"
            />
            <img
              src="/images/home/arcade-960.webp"
              alt=""
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <span className="btn btn-paper video-label">
            <svg viewBox="0 0 12 14" className="h-3.5 w-3" fill="currentColor" aria-hidden>
              <path d="M0 0l12 7-12 7z" />
            </svg>
            Watch the introduction
          </span>
        </button>
      )}
    </div>
  );
}
