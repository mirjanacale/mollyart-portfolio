interface LogoProps {
  /** Header sits it on the left edge; the footer centres it. */
  align?: 'start' | 'center';
}

/** The MollyArt lockup: gold wordmark over the artist's name, one link home. */
export function Logo({ align = 'start' }: LogoProps) {
  return (
    <a
      className={`logo${align === 'center' ? ' logo--center' : ''}`}
      href="#top"
      aria-label="MollyArt – Mirjana Cale, home"
    >
      <span className="logo-mark">MollyArt</span>
      <span className="logo-name">Mirjana Cale</span>
    </a>
  );
}
