/** Quiet corner mark on a sold painting's grid card and rotunda frame. Hidden
    from screen readers: the frame's own aria-label already says "sold". */
export function SoldLabel() {
  return (
    <span className="sold-label" aria-hidden="true">
      Sold
    </span>
  );
}
