import { MOLLAVIE_URL, SHOP_ENABLED } from '../data/site';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="site-header">
      <Logo />
      <nav aria-label="Main">
        <a href="#paintings">Gallery</a>
        {SHOP_ENABLED ? (
          <a href={MOLLAVIE_URL} target="_blank" rel="noopener noreferrer">
            Shop
          </a>
        ) : (
          // The shop is closed: land on the Paintings section, where the
          // "coming soon" note sits under the heading.
          <a href="#paintings">Shop</a>
        )}
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}
