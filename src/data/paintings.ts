export type PaintingStatus = 'available' | 'sold';

/** Two sizes from one photo, cropped to the painting's own edges. */
export interface PaintingImage {
  /** Lightbox: ~2400px on the long side, WebP ~80 */
  full: string;
  /** Rotunda, grid cards, lightbox thumbnail and fallback: ~900px, WebP ~75 */
  medium: string;
}

export interface Painting {
  id: string;
  title: string;
  year: number;
  medium: string;
  /** Dimensions of the physical work in inches, width × height. The lightbox
      shows them beside the year with the centimetre conversion. */
  size: { width: number; height: number };
  /** Sold works show a corner label on the grid and rotunda, and swap the
      lightbox's buy button for a link to the shop's other work. */
  status: PaintingStatus;
  /** One line about the work, shown under the year in the lightbox */
  description: string;
  /** The painting's photos. Rotunda, grid and lightbox all read from here,
      so swapping a file means changing it in this one place. */
  image: PaintingImage;
  /** width / height of the source image. Records the work's proportions; the
      gallery tiles are square and cover-crop the image, so it drives no layout. */
  aspectRatio: string;
  /** `object-position` for the square grid card, which crops the painting to
      cover it. Steers which slice is kept, e.g. 'center top' to keep a face.
      Omit for the default centre crop. The rotunda and lightbox never crop. */
  imagePosition?: string;
  /** Hangs on the rotating hero wall. All seven works are currently marked. */
  featuredInHero?: boolean;
  /** Close-up photos shown after the full painting in the lightbox strip.
      Files live in public/images/paintings/details/, named
      <id>-detail-1.webp, <id>-detail-2.webp, … Omit for no strip. */
  details?: string[];
}

const DETAILS = '/images/paintings/details';

// PLACEHOLDER COPY: every `size` and `description` below is a stand-in for
// Mirjana to replace. Sizes are proportioned to each image's aspect ratio so
// the layout reads correctly, but none of them are measured. Every `status`
// is 'available' unless the work has sold.

// Adding a painting: from one photo cropped to the canvas edges, export
// public/paintings/<id>-full.webp (2400px long side) and <id>-medium.webp
// (900px), then add one entry here. Becoming, Blue Whisper, The Truth, Green
// Muse and One follow this; the other two still point at their older shop
// photos until new ones replace them. Order below is the order on the wall;
// every painting gets an identically sized tile, so position carries no emphasis.
export const paintings: Painting[] = [
  {
    id: 'becoming',
    title: 'Becoming',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 36, height: 30 },
    status: 'available',
    description: 'A figure caught mid-turn, halfway out of the colour behind her.',
    image: {
      full: '/paintings/becoming-full.webp',
      medium: '/paintings/becoming-medium.webp',
    },
    aspectRatio: '6336 / 6472',
    featuredInHero: true,
    // TEST: stand-in crops of the full photo (halo, damask dress, curls)
    // until real close-up photos replace them.
    details: [
      `${DETAILS}/becoming-detail-1.webp`,
      `${DETAILS}/becoming-detail-2.webp`,
      `${DETAILS}/becoming-detail-3.webp`,
    ],
  },
  {
    id: 'the-truth',
    title: 'The Truth',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 24, height: 32 },
    status: 'available',
    description: 'Painted in one sitting, then left alone.',
    image: {
      full: '/paintings/the-truth-full.webp',
      medium: '/paintings/the-truth-medium.webp',
    },
    aspectRatio: '2315 / 3148',
    // The square card would otherwise cut through her halo and forehead.
    imagePosition: 'center top',
    featuredInHero: true,
    // TEST: stand-in crops of the full photo (gold halo, face, chest damask)
    // until real close-up photos replace them.
    details: [
      `${DETAILS}/the-truth-detail-1.webp`,
      `${DETAILS}/the-truth-detail-2.webp`,
      `${DETAILS}/the-truth-detail-3.webp`,
    ],
  },
  {
    id: 'green-muse',
    title: 'Green Muse',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 22, height: 26 },
    status: 'sold',
    description: 'The green kept moving until it settled where it wanted to be.',
    // The photo is 1590 × 1878, under the 2400px target, so full is its native size.
    image: {
      full: '/paintings/green-muse-full.webp',
      medium: '/paintings/green-muse-medium.webp',
    },
    aspectRatio: '1590 / 1878',
    featuredInHero: true,
    // TEST: stand-in crops of the full photo (eyes, stencilled hair, skin
    // impasto) until real close-up photos replace them.
    details: [
      `${DETAILS}/green-muse-detail-1.webp`,
      `${DETAILS}/green-muse-detail-2.webp`,
      `${DETAILS}/green-muse-detail-3.webp`,
    ],
  },
  {
    id: 'blue-whisper',
    title: 'Blue Whisper',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 24, height: 32 },
    status: 'available',
    description: 'Quieter than the rest of the series, and deliberately so.',
    // The photo is 1590 × 2135, under the 2400px target, so full is its native size.
    image: {
      full: '/paintings/blue-whisper-full.webp',
      medium: '/paintings/blue-whisper-medium.webp',
    },
    aspectRatio: '1590 / 2135',
    featuredInHero: true,
    // TEST: stand-in crops of the full photo (tile pattern, eyes, curls)
    // until real close-up photos replace them.
    details: [
      `${DETAILS}/blue-whisper-detail-1.webp`,
      `${DETAILS}/blue-whisper-detail-2.webp`,
      `${DETAILS}/blue-whisper-detail-3.webp`,
    ],
  },
  {
    id: 'one',
    title: 'One',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 24, height: 38 },
    status: 'sold',
    description: 'A single figure, painted without a reference photo.',
    image: {
      full: '/paintings/one-full.webp',
      medium: '/paintings/one-medium.webp',
    },
    aspectRatio: '2142 / 3389',
    // Tall enough that a centred square would sit on the edge of her face.
    imagePosition: 'center top',
    featuredInHero: true,
    // TEST: stand-in crops of the full photo (red curls, gold damask, the
    // raised hand) until real close-up photos replace them.
    details: [
      `${DETAILS}/one-detail-1.webp`,
      `${DETAILS}/one-detail-2.webp`,
      `${DETAILS}/one-detail-3.webp`,
    ],
  },
  {
    id: 'freedom',
    title: 'Freedom',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 32, height: 24 },
    status: 'available',
    description: 'The last canvas of the year, and the loosest.',
    image: {
      full: '/paintings/freedom-full.jpg',
      medium: '/paintings/freedom.webp',
    },
    aspectRatio: '1600 / 1204',
    featuredInHero: true,
    // TEST: stand-in crops of the 1600px shop photo; soft until real close-ups replace them.
    details: [
      `${DETAILS}/freedom-detail-1.webp`,
      `${DETAILS}/freedom-detail-2.webp`,
      `${DETAILS}/freedom-detail-3.webp`,
    ],
  },
  {
    id: 'eyes-of-the-wild',
    title: 'Eyes of the Wild',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 36, height: 24 },
    status: 'available',
    description: 'Started as a study of an animal and ended somewhere else.',
    image: {
      full: '/paintings/eyes-of-the-wild-full.jpg',
      medium: '/paintings/eyes-of-the-wild.webp',
    },
    aspectRatio: '3 / 2',
    featuredInHero: true,
    // TEST: stand-in crops of the 1600px shop photo; soft until real close-ups replace them.
    details: [
      `${DETAILS}/eyes-of-the-wild-detail-1.webp`,
      `${DETAILS}/eyes-of-the-wild-detail-2.webp`,
      `${DETAILS}/eyes-of-the-wild-detail-3.webp`,
    ],
  },
];

/** The works on the hero rotunda, in wall order. The ring derives its angular
    step from this length, so adding or removing one respaces it automatically. */
export const heroPaintings: Painting[] = paintings.filter((p) => p.featuredInHero);
