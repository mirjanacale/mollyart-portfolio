/**
 * The painting behind the whole page: a blurred copy underneath, the sharp
 * painting on top fading into it towards the edges, and a warm wash over both.
 * Purely decorative, so it's hidden from assistive tech. If the image fails to
 * load, the parchment ground simply shows through.
 */
export function BackgroundPainting() {
  return (
    <div className="bg-painting" aria-hidden="true">
      <div className="bg-painting-soft" />
      <div className="bg-painting-sharp" />
      <div className="bg-painting-warm" />
    </div>
  );
}
