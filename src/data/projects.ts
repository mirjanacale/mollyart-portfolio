import { MOLLAVIE_URL, SHOP_ENABLED } from './site';

/** An award mark pinned to the card's top-right corner, over the screenshot. */
export interface ProjectBadge {
  /** Used exactly as supplied: no recolouring or cropping. */
  imageSrc: string;
  /** "Lovie Awards" plus the honour exactly as the badge states it */
  alt: string;
  /** The award listing; opens in a new tab. Omit until there is one and the
      badge is a plain image that clicks through to the card. */
  url?: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  /** null = link not live yet; the card renders without a link (no dead hrefs) */
  url: string | null;
  /** null = no screenshot yet; the card falls back to a burgundy gradient */
  imageSrc: string | null;
  /**
   * `object-position` for the card image. Cards show the image's full height
   * and crop its width, so this steers which horizontal slice is kept. Omit
   * where the image is already cropped to the intended framing.
   */
  imagePosition?: string;
  badge?: ProjectBadge;
  /** Hidden from the cards and the footer while SHOP_ENABLED is off, for a
      project that points at the shop. */
  requiresShop?: boolean;
}

export const projects: Project[] = [
  {
    id: 'mollavie',
    name: 'Mollavie',
    tagline: "Molly's online art shop — original paintings, shipped worldwide.",
    url: MOLLAVIE_URL,
    imageSrc: '/projects/mollavie.webp',
    requiresShop: true,
  },
  {
    id: 'mollyfinishart',
    name: 'MollyFinishArt',
    tagline:
      'AI art coaching app — chatbot art teacher, idea generator, project management, and community for artists.',
    url: 'https://play.google.com/store/apps/details?id=app.lovable.mollyfinishart&pcampaignid=web_share',
    // Phone screenshot cut to the desktop card's 4:5, status bar removed. The
    // mobile card is 16:10, so it keeps the slice holding the headline.
    imageSrc: '/projects/mollyfinishart.webp',
    imagePosition: 'center 30%',
    badge: {
      imageSrc: '/projects/badges/lovie-2026-bronze.png',
      alt: 'Lovie Awards: 2026 Bronze Winner',
    },
  },
  {
    id: 'mollycolor',
    name: 'MollyColor',
    tagline: 'A live colour tool for artists and designers.',
    url: 'https://play.google.com/store/apps/details?id=com.lovable.mollydragonepaletteapp&pcampaignid=web_share',
    imageSrc: '/projects/mollycolor.webp',
  },
  {
    id: 'developer-work',
    name: 'Developer work',
    tagline: "Mirjana's software development portfolio.",
    url: 'https://mirjana-cale-portfolio.vercel.app/index.html#projects',
    imageSrc: '/projects/developer.webp',
  },
];

/** The projects on show: the project cards and the footer links both read
    this, so a shop project disappears from both at once while the shop is off. */
export const shownProjects: Project[] = projects.filter(
  (project) => SHOP_ENABLED || !project.requiresShop,
);
