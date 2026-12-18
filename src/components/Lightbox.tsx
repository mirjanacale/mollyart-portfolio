import { useEffect, useRef, useState } from 'react';
import type { Painting } from '../data/paintings';
import { MOLLAVIE_URL, SHOP_ENABLED, enquiryMailto } from '../data/site';
import { ZoomableImage } from './ZoomableImage';

/** One view in the lightbox: the full painting, or one of its close-ups. */
interface Shot {
  src: string;
  thumb: string;
  alt: string;
  label: string;
}

interface LightboxProps {
  paintings: Painting[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_THRESHOLD = 50;
const CM_PER_INCH = 2.54;
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** "80 × 110 cm (31.5 × 43.3 in)" — each half kept unbroken so a narrow
    column wraps between them, never inside one. */
function Dimensions({ size }: { size: NonNullable<Painting['size']> }) {
  const inches = (cm: number) => (cm / CM_PER_INCH).toFixed(1);
  return (
    <>
      <span className="lightbox-nowrap">
        {size.width} × {size.height} cm
      </span>{' '}
      <span className="lightbox-nowrap">
        ({inches(size.width)} × {inches(size.height)} in)
      </span>
    </>
  );
}

export function Lightbox({ paintings, index, onClose, onNavigate }: LightboxProps) {
  const painting = paintings[index];
  const [fullFailed, setFullFailed] = useState<Record<string, boolean>>({});
  // Any image (main, close-up or thumbnail) that failed to load, by URL.
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  // Which view is showing, and for which painting.
  const [active, setActive] = useState({ id: painting.id, index: 0 });
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Every way of changing painting comes through here, so each one opens on
  // its full view, even a painting visited before.
  const navigate = (next: number) => {
    setActive({ id: paintings[next].id, index: 0 });
    onNavigate(next);
  };
  const goPrev = () => navigate((index - 1 + paintings.length) % paintings.length);
  const goNext = () => navigate((index + 1) % paintings.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Tab') trapFocus(e);
    };
    // Tab wraps from the last control back to the first (and Shift+Tab the
    // other way), so focus never falls through to the page behind.
    const trapFocus = (e: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const showFullFailed = fullFailed[painting.id] === true;
  const sold = painting.status === 'sold';

  const shots: Shot[] = [
    {
      src: showFullFailed ? painting.image.medium : painting.image.full,
      thumb: painting.image.medium,
      alt: painting.title,
      label: 'Full painting',
    },
    ...(painting.details ?? []).map((src, i) => ({
      src,
      thumb: src,
      alt: `${painting.title}, detail ${i + 1}`,
      label: `Detail ${i + 1}`,
    })),
  ];
  const activeIndex = active.id === painting.id ? Math.min(active.index, shots.length - 1) : 0;
  const shot = shots[activeIndex];

  const markBroken = (src: string) => {
    setBroken((prev) => ({ ...prev, [src]: true }));
    if (import.meta.env.DEV) console.error(`Lightbox image failed to load: ${src}`);
  };

  // The full image falls back to the grid image first; only if that fails
  // too, or a close-up fails, does the stage show a message instead.
  const onShotError = () => {
    if (activeIndex === 0 && !showFullFailed) {
      setFullFailed((prev) => ({ ...prev, [painting.id]: true }));
    } else {
      markBroken(shot.src);
    }
  };

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={painting.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (delta > SWIPE_THRESHOLD) goPrev();
        else if (delta < -SWIPE_THRESHOLD) goNext();
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close"
      >
        &times;
      </button>

      <button type="button" className="lightbox-arrow lightbox-arrow--prev" onClick={goPrev} aria-label="Previous painting">
        &#8249;
      </button>

      {/* The figure's empty margins count as "outside" too: a click there
          closes, a click on the painting or the text does not. */}
      <figure
        className="lightbox-figure"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className={`lightbox-media${shots.length > 1 ? ' has-views' : ''}`}>
          {broken[shot.src] ? (
            <p className="lightbox-missing">This image couldn't be loaded.</p>
          ) : (
            <ZoomableImage key={shot.src} src={shot.src} alt={shot.alt} onError={onShotError} />
          )}

          <p className="lightbox-hint">
            <span className="lightbox-hint-mouse">Click to see the details</span>
            <span className="lightbox-hint-touch">Pinch to zoom</span>
          </p>

          {shots.length > 1 && (
            <ul className="lightbox-thumbs" aria-label="Views of this painting">
              {shots.map((s, i) => (
                <li key={s.src}>
                  <button
                    type="button"
                    className={`lightbox-thumb${i === activeIndex ? ' is-active' : ''}`}
                    aria-label={s.label}
                    aria-pressed={i === activeIndex}
                    onClick={() => setActive({ id: painting.id, index: i })}
                  >
                    {broken[s.thumb] ? (
                      <span className="lightbox-thumb-fallback">{i === 0 ? 'Full' : i}</span>
                    ) : (
                      <img src={s.thumb} alt="" onError={() => markBroken(s.thumb)} />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <figcaption className="lightbox-text">
          <span className="lightbox-medium">{painting.medium}</span>
          <h2 className="lightbox-title">{painting.title}</h2>
          {painting.size && (
            <p className="lightbox-meta">
              <Dimensions size={painting.size} />
            </p>
          )}
          <hr className="lightbox-rule" />
          <p className="lightbox-description">{painting.description}</p>
          {showFullFailed && <p className="lightbox-note">Image unavailable at full size</p>}

          <div className="lightbox-availability">
            <span className={`lightbox-status${sold ? ' is-sold' : ''}`}>
              {sold ? 'Sold' : 'Available'}
            </span>
            {/* SHOP_ENABLED off: the same two buttons, same classes, as email
                enquiries instead of shop links. */}
            {sold ? (
              SHOP_ENABLED ? (
                <a
                  className="shop-button"
                  href={MOLLAVIE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See available paintings
                </a>
              ) : (
                <a
                  className="shop-button"
                  href={enquiryMailto(`Enquiry about work similar to ${painting.title}`)}
                >
                  Enquire about similar work
                </a>
              )
            ) : SHOP_ENABLED ? (
              <a
                className="buy-button"
                href={MOLLAVIE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy on Mollavie
              </a>
            ) : (
              <a className="buy-button" href={enquiryMailto(`Enquiry about ${painting.title}`)}>
                Enquire
              </a>
            )}
          </div>
        </figcaption>
      </figure>

      <button type="button" className="lightbox-arrow lightbox-arrow--next" onClick={goNext} aria-label="Next painting">
        &#8250;
      </button>
    </div>
  );
}
