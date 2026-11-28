import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';

/** Click (desktop) and double-tap (touch) zoom to this; a pinch can go further. */
const ZOOM = 2.5;
const MAX_PINCH = 4;
const DOUBLE_TAP_MS = 300;
const DOUBLE_TAP_SLOP = 30;
const MOVE_SLOP = 8;

interface View {
  scale: number;
  x: number;
  y: number;
}

const RESET: View = { scale: 1, x: 0, y: 0 };

/** Keeps a zoomed image covering its stage: no gap opens at any edge. */
function clamp(view: View, width: number, height: number): View {
  const scale = Math.min(Math.max(view.scale, 1), MAX_PINCH);
  return {
    scale,
    x: Math.min(0, Math.max(width * (1 - scale), view.x)),
    y: Math.min(0, Math.max(height * (1 - scale), view.y)),
  };
}

/** Zoomed in around a point so that point stays under the pointer; moving the
    pointer across the stage then pans across the whole image in proportion. */
function zoomAt(px: number, py: number): View {
  return { scale: ZOOM, x: -px * (ZOOM - 1), y: -py * (ZOOM - 1) };
}

type Gesture =
  | { kind: 'pinch'; dist: number; midX: number; midY: number; start: View }
  | { kind: 'pan'; x: number; y: number; start: View; moved: boolean }
  | { kind: 'tap'; x: number; y: number; moved: boolean };

interface ZoomableImageProps {
  src: string;
  alt: string;
  onError: () => void;
}

/**
 * The lightbox's main image. Desktop: click to zoom 2.5×, move the cursor to
 * pan, click again to zoom out; Enter or Space zooms into the centre. Touch:
 * pinch, or double-tap to zoom 2.5× and back, and drag to pan while zoomed.
 * Give it a key per image so the zoom resets whenever the image changes.
 */
export function ZoomableImage({ src, alt, onError }: ZoomableImageProps) {
  const stageRef = useRef<HTMLButtonElement>(null);
  const [view, setView] = useState<View>(RESET);
  const [gesturing, setGesturing] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointerType = useRef('mouse');
  const zoomed = view.scale > 1;

  // Touch is wired natively: pinch and pan have to call preventDefault, which
  // React's passive touch listeners can't. Stopping propagation here also
  // keeps the lightbox's swipe-to-next from firing mid-pinch or while zoomed.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let gesture: Gesture | null = null;
    let pinched = false;
    let lastTap: { time: number; x: number; y: number } | null = null;

    const local = (t: Touch) => {
      const r = stage.getBoundingClientRect();
      return { x: t.clientX - r.left, y: t.clientY - r.top };
    };
    const pair = (e: TouchEvent) => {
      const a = local(e.touches[0]);
      const b = local(e.touches[1]);
      return { dist: Math.hypot(a.x - b.x, a.y - b.y), midX: (a.x + b.x) / 2, midY: (a.y + b.y) / 2 };
    };

    const onStart = (e: TouchEvent) => {
      if (e.touches.length >= 2) {
        gesture = { kind: 'pinch', ...pair(e), start: viewRef.current };
        pinched = true;
        setGesturing(true);
        e.stopPropagation();
        return;
      }
      const p = local(e.touches[0]);
      if (viewRef.current.scale > 1) {
        gesture = { kind: 'pan', x: p.x, y: p.y, start: viewRef.current, moved: false };
        setGesturing(true);
        e.stopPropagation();
      } else {
        gesture = { kind: 'tap', x: p.x, y: p.y, moved: false };
      }
    };

    const onMove = (e: TouchEvent) => {
      if (!gesture) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (gesture.kind === 'pinch' && e.touches.length >= 2) {
        const { dist, midX, midY } = pair(e);
        const s0 = gesture.start;
        const scale = Math.min(Math.max(s0.scale * (dist / gesture.dist), 1), MAX_PINCH);
        // The point of the painting that started under the fingers stays under them.
        const cx = (gesture.midX - s0.x) / s0.scale;
        const cy = (gesture.midY - s0.y) / s0.scale;
        setView(clamp({ scale, x: midX - cx * scale, y: midY - cy * scale }, w, h));
        e.preventDefault();
        e.stopPropagation();
      } else if (gesture.kind === 'pan') {
        const p = local(e.touches[0]);
        const dx = p.x - gesture.x;
        const dy = p.y - gesture.y;
        if (Math.hypot(dx, dy) > MOVE_SLOP) gesture.moved = true;
        setView(clamp({ ...gesture.start, x: gesture.start.x + dx, y: gesture.start.y + dy }, w, h));
        e.preventDefault();
        e.stopPropagation();
      } else if (gesture.kind === 'tap') {
        const p = local(e.touches[0]);
        if (Math.hypot(p.x - gesture.x, p.y - gesture.y) > MOVE_SLOP) gesture.moved = true;
      }
    };

    const onEnd = (e: TouchEvent) => {
      if (pinched || viewRef.current.scale > 1) e.stopPropagation();
      if (e.touches.length > 0) {
        // One finger lifted mid-pinch: carry on panning with the one left.
        if (gesture?.kind === 'pinch' && e.touches.length === 1) {
          const p = local(e.touches[0]);
          gesture = { kind: 'pan', x: p.x, y: p.y, start: viewRef.current, moved: true };
        }
        return;
      }
      const ended = gesture;
      gesture = null;
      setGesturing(false);
      if (pinched) {
        pinched = false;
        lastTap = null;
        if (viewRef.current.scale < 1.05) setView(RESET);
        return;
      }
      if (!ended || ended.kind === 'pinch' || ended.moved) {
        lastTap = null;
        return;
      }
      const isDoubleTap =
        lastTap !== null &&
        e.timeStamp - lastTap.time < DOUBLE_TAP_MS &&
        Math.hypot(ended.x - lastTap.x, ended.y - lastTap.y) < DOUBLE_TAP_SLOP;
      if (!isDoubleTap) {
        lastTap = { time: e.timeStamp, x: ended.x, y: ended.y };
        return;
      }
      lastTap = null;
      // No synthetic click and no browser zoom after our double-tap.
      e.preventDefault();
      e.stopPropagation();
      setView(
        viewRef.current.scale > 1
          ? RESET
          : clamp(zoomAt(ended.x, ended.y), stage.clientWidth, stage.clientHeight),
      );
    };

    const onCancel = () => {
      gesture = null;
      pinched = false;
      setGesturing(false);
    };

    stage.addEventListener('touchstart', onStart, { passive: false });
    stage.addEventListener('touchmove', onMove, { passive: false });
    stage.addEventListener('touchend', onEnd, { passive: false });
    stage.addEventListener('touchcancel', onCancel);
    return () => {
      stage.removeEventListener('touchstart', onStart);
      stage.removeEventListener('touchmove', onMove);
      stage.removeEventListener('touchend', onEnd);
      stage.removeEventListener('touchcancel', onCancel);
    };
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    pointerType.current = e.pointerType;
  };

  const onClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    // detail is 0 for Enter/Space; taps are handled by the touch code above.
    const keyboard = e.detail === 0;
    if (!keyboard && pointerType.current === 'touch') return;
    if (zoomed) {
      setView(RESET);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    setView(keyboard ? zoomAt(r.width / 2, r.height / 2) : zoomAt(e.clientX - r.left, e.clientY - r.top));
  };

  const onMouseMove = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (!zoomed || pointerType.current === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    setView(zoomAt(e.clientX - r.left, e.clientY - r.top));
  };

  return (
    <button
      ref={stageRef}
      type="button"
      className={`lightbox-stage${zoomed ? ' is-zoomed' : ''}${gesturing ? ' is-gesturing' : ''}`}
      aria-label={zoomed ? `Zoom out of ${alt}` : `Zoom in to ${alt}`}
      onPointerDown={onPointerDown}
      onClick={onClick}
      onMouseMove={onMouseMove}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        onError={onError}
      />
    </button>
  );
}
