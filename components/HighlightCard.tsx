"use client";

import { useState } from "react";
import type { HighlightInfo } from "@/lib/video";

export function HighlightCard({ h, name }: { h: HighlightInfo; name: string }) {
  const [playing, setPlaying] = useState(false);

  if (h.platform === "youtube" && h.youtubeId) {
    return (
      <figure className="film">
        <div className="film__frame">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${h.youtubeId}?autoplay=1&rel=0`}
              title={`${name}: ${h.title}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="film__poster"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${h.title} for ${name}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${h.youtubeId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                width={480}
                height={360}
              />
              <span className="play play--lg" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M8.5 6.2v11.6L18 12z" fill="currentColor" /></svg>
              </span>
            </button>
          )}
        </div>
        <figcaption>
          <span>{h.title}</span>
          <a href={h.url} target="_blank" rel="noopener noreferrer">
            Open on YouTube<span className="sr-only"> for {name} (new tab)</span>
          </a>
        </figcaption>
      </figure>
    );
  }

  return (
    <a className="film film--link" href={h.url} target="_blank" rel="noopener noreferrer">
      <span className="play play--lg" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8.5 6.2v11.6L18 12z" fill="currentColor" /></svg>
      </span>
      <span className="film__text">
        <strong>{h.title}</strong>
        <span>Watch on {h.platformName}<span className="sr-only"> for {name} (new tab)</span></span>
      </span>
    </a>
  );
}
