const CM_PER_INCH = 2.54;

interface DimensionsProps {
  /** Centimetres, width × height */
  size: { width: number; height: number };
}

/** "80 × 110 cm (31.5 × 43.3 in)" — each half kept unbroken so a narrow
    column wraps between them, never inside one. */
export function Dimensions({ size }: DimensionsProps) {
  const inches = (cm: number) => (cm / CM_PER_INCH).toFixed(1);
  return (
    <>
      <span className="nowrap">
        {size.width} × {size.height} cm
      </span>{' '}
      <span className="nowrap">
        ({inches(size.width)} × {inches(size.height)} in)
      </span>
    </>
  );
}
