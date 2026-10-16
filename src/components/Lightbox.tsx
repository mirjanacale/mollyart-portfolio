import { useEffect, useRef, useState } from 'react';
import type { Painting } from '../data/paintings';
import { MOLLAVIE_URL } from '../data/site';

interface LightboxProps {
  paintings: Painting[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_THRESHOLD = 50;
const CM_PER_INCH = 2.54;
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** "36 × 30 in (91 × 76 cm)" — each half kept unbroken so a narrow column
    wraps between them, never inside one. */
function Dimensions({ size }: { size: Painting['size'] }) {
  const cm = (inches: number) => Math.round(inches * CM_PER_INCH);
  return (
    <>
      <span className="lightbox-nowrap">
        {size.width} × {size.height} in
      </span>{' '}
      <span className="lightbox-nowrap">
        ({cm(size.width)} × {cm(size.height)} cm)
      </span>
    </>
  );
}

export function Lightbox({ paintings, index, onClose, onNavigate }: LightboxProps) {
  const painting = paintings[index];
  const [fullFailed, setFullFailed] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const goPrev = () => onNavigate((index - 1 + paintings.length) % paintings.length);
  const goNext = () => onNavigate((index + 1) % paintings.length);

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

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${painting.title}, ${painting.year}`}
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
        <img
          key={painting.id}
          className="lightbox-image"
          src={showFullFailed ? painting.src : painting.fullSrc}
          alt={painting.title}
          onError={() => {
            if (!showFullFailed) {
              setFullFailed((prev) => ({ ...prev, [painting.id]: true }));
            }
          }}
        />
        <figcaption className="lightbox-text">
          <span className="lightbox-medium">{painting.medium}</span>
          <h2 className="lightbox-title">{painting.title}</h2>
          <p className="lightbox-meta">
            {painting.year} · <Dimensions size={painting.size} />
          </p>
          <hr className="lightbox-rule" />
          <p className="lightbox-description">{painting.description}</p>
          {showFullFailed && <p className="lightbox-note">Image unavailable at full size</p>}

          <div className="lightbox-availability">
            <span className="lightbox-status">{sold ? 'Sold' : 'Available'}</span>
            {sold ? (
              // Contact details live in About; closing first lets the page
              // underneath scroll there instead of staying locked.
              <a className="lightbox-enquire" href="#about" onClick={onClose}>
                Enquire about similar work
              </a>
            ) : (
              <a
                className="buy-button"
                href={MOLLAVIE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy on Mollavie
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
