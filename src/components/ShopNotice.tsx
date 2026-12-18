/** Shown under the Paintings heading while SHOP_ENABLED is off. */
export function ShopNotice() {
  return (
    <aside className="shop-notice" aria-label="Shop status">
      <p className="shop-notice-title">Shop coming soon</p>
      <p className="shop-notice-text">
        Until then, open any painting and choose Enquire to ask about it by email.
      </p>
    </aside>
  );
}
