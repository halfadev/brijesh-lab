"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Video = { title: string; format: string; targetLength: string; teachingSequence?: string };

type LessonVideoProps =
  | { video: Video; placeholderTitle?: never; placeholderText?: never; youtubeId?: never; title?: never; posterSrc?: never; className?: string; autoplayOnClick?: boolean }
  | { video?: never; placeholderTitle: string; placeholderText?: string; youtubeId?: never; title?: never; posterSrc?: never; className?: string; autoplayOnClick?: boolean }
  | { video?: never; placeholderTitle?: never; placeholderText?: never; youtubeId: string; title: string; posterSrc?: string; className?: string; autoplayOnClick?: boolean };

export function LessonVideo({ video, placeholderTitle, placeholderText, youtubeId, title, posterSrc, className, autoplayOnClick = true }: LessonVideoProps) {
  const [showPlayer, setShowPlayer] = useState(!posterSrc);
  const player = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (posterSrc && showPlayer) player.current?.focus();
  }, [posterSrc, showPlayer]);

  if (youtubeId) {
    return (
      <section className={`lesson-video video-frame video-frame-embed ${className ?? ""}`.trim()} aria-label={title}>
        {posterSrc && !showPlayer ? (
          <button
            className="video-poster-button"
            type="button"
            aria-label={`Play ${title}`}
            onClick={() => setShowPlayer(true)}
          >
            <Image
              src={posterSrc}
              alt=""
              fill
              sizes="(max-width: 760px) calc(100vw - 36px), 48vw"
            />
            <span className="video-poster-play" aria-hidden="true">
              <span />
            </span>
          </button>
        ) : (
          <iframe
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&playsinline=1${posterSrc && autoplayOnClick ? "&autoplay=1" : ""}`}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </section>
    );
  }

  if (!video) {
    return (
      <section className={`lesson-video video-frame ${className ?? ""}`.trim()} aria-label={placeholderTitle}>
        <div className="video-frame-copy">
          <p className="video-frame-title">{placeholderTitle}</p>
          {placeholderText ? <p>{placeholderText}</p> : null}
        </div>
      </section>
    );
  }

  return <section className={`lesson-video ${className ?? ""}`.trim()} aria-label="Video in development"><p className="eyebrow">Video placeholder</p><dl><div><dt>Working title</dt><dd>{video.title}</dd></div><div><dt>Format</dt><dd>{video.format}</dd></div><div><dt>Target length</dt><dd>{video.targetLength}</dd></div>{video.teachingSequence ? <div><dt>Teaching sequence</dt><dd>{video.teachingSequence}</dd></div> : null}<div><dt>YouTube embed</dt><dd>Pending</dd></div></dl></section>;
}
