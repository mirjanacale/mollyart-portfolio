export interface Film {
  id: string;
  /** public/videos/<name>.mp4 */
  src: string;
  /** Still shown until the video plays, and instead of it with reduced motion */
  poster: string;
  /** Pixel size of the video, width × height. Sets the frame's shape, and on
      desktop each frame's share of the row so both come out the same height. */
  width: number;
  height: number;
  /** Read out in place of the video; also the poster's alt text */
  label: string;
  /** The museum label under the video, set like the lightbox's */
  work: {
    title: string;
    medium: string;
    /** The physical work in centimetres, width × height; inches are derived */
    size: { width: number; height: number };
    description: string;
  };
}

// Order is left to right on desktop, top to bottom on a phone.
export const films: Film[] = [
  {
    id: 'red-queen',
    src: '/videos/painting-video.mp4',
    poster: '/videos/painting-poster.jpg',
    width: 720,
    height: 1280,
    label: 'Video of Red Queen, two paintings in one ornate gold frame',
    work: {
      title: 'Red Queen',
      medium: 'Acrylic on board',
      size: { width: 64, height: 120 },
      description:
        'Two paintings, one frame, one story. Mythology, feminine power and mystery come together in crimson, deep black and gold, held in an ornate vintage frame.',
    },
  },
  {
    id: 'mirror-muse',
    src: '/videos/painting-video-2.mp4',
    poster: '/videos/painting-poster-2.jpg',
    width: 1280,
    height: 720,
    label:
      'Close-up video of Mirror Muse, two paintings of a horned woman either side of a mirror in an ornate gold frame',
    work: {
      title: 'Mirror Muse',
      medium: 'Acrylic on board',
      size: { width: 120, height: 64 },
      description:
        'Two horned women watch from either side of a mirror, with dark curls, golden horns and red built up thick like petals. Between them, the mirror holds whoever stands in front of it, so the viewer becomes part of the painting.',
    },
  },
];
