/**
 * Warm dark-brown promotional band from 2.pdf page 1 bottom, preserving visible
 * background color, golden underline, and section height without inventing unreadable text.
 */
function PromotionalSection() {
  return (
    <section className="j-promo-band-section" aria-label="প্রমোশনাল সেকশন">
      <div className="j-heading-underline" aria-hidden="true">
        <span className="j-heading-underline__left" />
        <span className="j-heading-underline__right" />
      </div>
    </section>
  );
}

export default PromotionalSection;
