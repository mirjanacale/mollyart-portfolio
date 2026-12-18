import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { films } from '../data/videos';
import type { Film } from '../data/videos';
import { Dimensions } from './Dimensions';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** Follows the setting live, so turning it on mid-visit swaps to the stills. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION).matches);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function logDev(message: string) {
  if (import.meta.env.DEV) console.error(message);
}

interface FilmFrameProps {
  film: Film;
  stillOnly: boolean;
}

/**
 * One looping video in a parchment mount. It plays only while a quarter of it
 * is on screen and pauses once scrolled away; preload="none" means nothing is
 * downloaded until it first comes into view. If the video can't load, the
 * poster takes its place; if the poster fails too, a short message does.
 */
function FilmFrame({ film, stillOnly }: FilmFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const showStill = stillOnly || videoFailed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || showStill) return;
    // React sets `muted` as a property only; make sure it's set before play().
    video.muted = true;

    const play = () => {
      video.play().catch((error: unknown) => {
        // AbortError: a pause cut the play short (scrolled past quickly).
        // NotAllowedError: the browser refused autoplay (e.g. iOS Low Power
        // Mode). Either way the poster stays up, which is the right result.
        const name = error instanceof DOMException ? error.name : '';
        if (name === 'AbortError' || name === 'NotAllowedError') return;
        logDev(`Video failed to play: ${film.src}`);
        setVideoFailed(true);
      });
    };

    if (!('IntersectionObserver' in window)) {
      play();
      return () => video.pause();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [showStill, film.src]);

  const frameStyle = {
    '--film-ratio': `${film.width} / ${film.height}`,
    // Width per unit of height: shares the desktop row so both frames match in height.
    '--film-share': film.width / film.height,
  } as CSSProperties;

  let content;
  if (showStill && posterFailed) {
    content = <p className="film-missing">This video couldn't be loaded.</p>;
  } else if (showStill) {
    content = (
      <img
        src={film.poster}
        alt={film.label}
        loading="lazy"
        onError={() => {
          setPosterFailed(true);
          logDev(`Video poster failed to load: ${film.poster}`);
        }}
      />
    );
  } else {
    content = (
      <video
        ref={videoRef}
        src={film.src}
        poster={film.poster}
        aria-label={film.label}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        onError={() => {
          setVideoFailed(true);
          logDev(`Video failed to load: ${film.src}`);
        }}
      />
    );
  }

  const { work } = film;

  return (
    <figure className="film" style={frameStyle}>
      <div className="film-window">{content}</div>
      <figcaption className="film-label">
        <span className="film-medium">{work.medium}</span>
        <h3 className="film-title">{work.title}</h3>
        <p className="film-size">
          <Dimensions size={work.size} />
        </p>
        <hr className="film-rule" />
        <p className="film-description">{work.description}</p>
      </figcaption>
    </figure>
  );
}

export function VideoSection() {
  const stillOnly = usePrefersReducedMotion();

  return (
    <section id="in-the-light" className="films">
      <div className="section-heading">
        <span className="eyebrow">On the wall</span>
        <h2>In the Light</h2>
      </div>
      <div className="film-row">
        {films.map((film) => (
          <FilmFrame key={film.id} film={film} stillOnly={stillOnly} />
        ))}
      </div>
    </section>
  );
}
