export type PaintingStatus = 'available' | 'sold';

export interface Painting {
  id: string;
  title: string;
  year: number;
  medium: string;
  /** Dimensions of the physical work in inches, width × height. The lightbox
      shows them beside the year with the centimetre conversion. */
  size: { width: number; height: number };
  /** Sold works swap the buy button for an enquiry link. */
  status: PaintingStatus;
  /** One line about the work, shown under the year in the lightbox */
  description: string;
  /** Grid-size image (~800px, WebP) */
  src: string;
  /** Full-quality image for the lightbox */
  fullSrc: string;
  /** width / height of the source image. Records the work's proportions; the
      gallery tiles are square and contain the image, so it drives no layout. */
  aspectRatio: string;
  /** Hangs on the rotating hero wall. All seven works are currently marked. */
  featuredInHero?: boolean;
}

// PLACEHOLDER COPY: every `size` and `description` below is a stand-in for
// Mirjana to replace. Sizes are proportioned to each image's aspect ratio so
// the layout reads correctly, but none of them are measured. Every `status`
// is 'available' until she marks a sale.

// Adding a painting: drop grid + full images into public/paintings/ and add
// one entry here. Order below is the order on the wall; every painting gets an
// identically sized tile, so position carries no emphasis.
export const paintings: Painting[] = [
  {
    id: 'becoming',
    title: 'Becoming',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 36, height: 30 },
    status: 'available',
    description: 'A figure caught mid-turn, halfway out of the colour behind her.',
    src: '/paintings/becoming.webp',
    fullSrc: '/paintings/becoming-full.jpg',
    aspectRatio: '1600 / 1333',
    featuredInHero: true,
  },
  {
    id: 'the-truth',
    title: 'The Truth',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 24, height: 32 },
    status: 'available',
    description: 'Painted in one sitting, then left alone.',
    src: '/paintings/the-truth.webp',
    fullSrc: '/paintings/the-truth-full.jpg',
    aspectRatio: '3 / 4',
    featuredInHero: true,
  },
  {
    id: 'green-muse',
    title: 'Green Muse',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 36, height: 30 },
    status: 'available',
    description: 'The green kept moving until it settled where it wanted to be.',
    src: '/paintings/green-muse.webp',
    fullSrc: '/paintings/green-muse-full.jpg',
    aspectRatio: '1600 / 1333',
    featuredInHero: true,
  },
  {
    id: 'blue-whisper',
    title: 'Blue Whisper',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 30, height: 25 },
    status: 'available',
    description: 'Quieter than the rest of the series, and deliberately so.',
    src: '/paintings/blue-whisper.webp',
    fullSrc: '/paintings/blue-whisper-full.jpg',
    aspectRatio: '1600 / 1333',
    featuredInHero: true,
  },
  {
    id: 'one',
    title: 'One',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 30, height: 40 },
    status: 'available',
    description: 'A single figure, painted without a reference photo.',
    src: '/paintings/one.webp',
    fullSrc: '/paintings/one-full.jpg',
    aspectRatio: '3 / 4',
    featuredInHero: true,
  },
  {
    id: 'freedom',
    title: 'Freedom',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 32, height: 24 },
    status: 'available',
    description: 'The last canvas of the year, and the loosest.',
    src: '/paintings/freedom.webp',
    fullSrc: '/paintings/freedom-full.jpg',
    aspectRatio: '1600 / 1204',
    featuredInHero: true,
  },
  {
    id: 'eyes-of-the-wild',
    title: 'Eyes of the Wild',
    year: 2025,
    medium: 'Acrylic on canvas',
    size: { width: 36, height: 24 },
    status: 'available',
    description: 'Started as a study of an animal and ended somewhere else.',
    src: '/paintings/eyes-of-the-wild.webp',
    fullSrc: '/paintings/eyes-of-the-wild-full.jpg',
    aspectRatio: '3 / 2',
    featuredInHero: true,
  },
];

/** The works on the hero rotunda, in wall order. The ring derives its angular
    step from this length, so adding or removing one respaces it automatically. */
export const heroPaintings: Painting[] = paintings.filter((p) => p.featuredInHero);
