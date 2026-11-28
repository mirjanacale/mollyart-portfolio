import { MOLLAVIE_URL } from '../data/site';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="site-header">
      <Logo />
      <nav aria-label="Main">
        <a href="#paintings">Gallery</a>
        <a href={MOLLAVIE_URL} target="_blank" rel="noopener noreferrer">
          Shop
        </a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}
