export const MOLLAVIE_URL = 'https://mollavie.onrender.com';
export const CONTACT_EMAIL = 'mirjana083@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/moly.art083/';

/**
 * Off while the Mollavie shop is down. Then the lightbox's buy buttons become
 * email enquiries, the Paintings section shows a "coming soon" note, the
 * header's Shop link points to that note, and the Mollavie project card and
 * footer link are hidden. Set to true and every shop link returns exactly as
 * before.
 */
export const SHOP_ENABLED = false;

/** A mailto link to Mirjana with the subject already filled in. */
export function enquiryMailto(subject: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
