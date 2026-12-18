# MollyArt — PRD

## Shop: temporarily disabled

**Status:** disabled since 18 December 2026. The Mollavie shop
(https://mollavie.onrender.com) is not working, so the site's shop features
are switched off with one flag: `SHOP_ENABLED` in `src/data/site.ts`.

While `SHOP_ENABLED = false`:

- A "Shop coming soon" banner sits under the Paintings heading
  (`src/components/ShopNotice.tsx`).
- Lightbox, available paintings: **Enquire** replaces "Buy on Mollavie" and
  opens an email to mirjana083@gmail.com with the subject
  "Enquiry about [painting title]".
- Lightbox, sold paintings: **Enquire about similar work** replaces
  "See available paintings", subject "Enquiry about work similar to
  [painting title]".
- Both buttons keep their existing styles (`.buy-button`, `.shop-button`).
- The header's Shop link goes to the Paintings section instead of Mollavie.
- The Mollavie project card is hidden (`requiresShop: true` in
  `src/data/projects.ts`).

No buy or shop code was deleted; it all sits behind the flag.

**TODO:** when Mollavie is connected and working again, set
`SHOP_ENABLED = true` in `src/data/site.ts`. That restores "Buy on Mollavie",
"See available paintings", the header Shop link to Mollavie and the Mollavie
project card, and removes the banner. Check that the shop URL loads first.
