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
  medium: string;
  /** Dimensions of the physical work in centimetres, width × height. The
      lightbox shows them under the title with the inch conversion. Omit while
      the work is unmeasured and the lightbox leaves the line out. */
  size?: { width: number; height: number };
  /** Sold works show a corner label on the grid and rotunda, and swap the
      lightbox's buy button for a link to the shop's other work. */
  status: PaintingStatus;
  /** A short paragraph about the work, shown under the size in the lightbox */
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

// Sizes and descriptions are Mirjana's own. Eyes of the Wild has no size
// until it is measured. Every `status` is 'available' unless the work has sold.

// Adding a painting: from one photo cropped to the canvas edges, export
// public/paintings/<id>-full.webp (2400px long side) and <id>-medium.webp
// (900px), then add one entry here. Becoming, Blue Whisper, The Truth Within, Green
// Muse and One follow this; the other two still point at their older shop
// photos until new ones replace them. Order below is the order on the wall;
// every painting gets an identically sized tile, so position carries no emphasis.
export const paintings: Painting[] = [
  {
    id: 'becoming',
    title: 'Becoming',
    medium: 'Acrylic on canvas',
    size: { width: 110, height: 110 },
    status: 'available',
    description:
      'This painting is about the space between who you were and who you are turning into. Nothing in it is fixed or finished. It holds the moment of change, when you are still unsure but already moving forward.',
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
    title: 'The Truth Within',
    medium: 'Acrylic on canvas',
    size: { width: 80, height: 110 },
    status: 'available',
    description:
      'She stands with her eyes closed, wings open behind her and patterns written across her skin. Everything she has lived through is there to see, worn rather than hidden. It is a portrait of being honest with yourself, even when it is uncomfortable.',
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
    medium: 'Acrylic on canvas',
    size: { width: 50, height: 60 },
    status: 'sold',
    description:
      'Green is the colour of growth, and this muse grows from the ground she stands on. She is calm, rooted and quietly powerful. The painting is about finding inspiration in nature and in stillness.',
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
    medium: 'Acrylic on canvas',
    size: { width: 50, height: 60 },
    status: 'available',
    description:
      'Some feelings are too quiet to say out loud. This piece lives in that softer place, calm on the surface with something deeper underneath. It asks you to come closer and listen.',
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
    medium: 'Acrylic on canvas',
    size: { width: 60, height: 80 },
    status: 'sold',
    description:
      'This piece is about connection, many parts coming together as a whole. Nothing stands alone and everything belongs. It speaks of unity, love and the quiet strength of being together.',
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
    medium: 'Acrylic on canvas',
    size: { width: 110, height: 80 },
    status: 'available',
    description:
      'Freedom here is not a big escape but a quiet decision to stop holding back. The painting carries the lightness that comes after letting go of what others expect. It is a celebration of choosing yourself.',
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
    medium: 'Acrylic on canvas',
    status: 'available',
    description:
      'Wild eyes look straight back at you, steady and unafraid. The painting is about instinct, the part of us that knows before we think. It is a reminder that something untamed still lives in all of us.',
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
