/**
 * Section 5: "আমাদের কেন বেছে নেবেন?" light-gray section matching PDF page 2
 * height, muted heading opacity, and red/pink underline without inventing extra cards.
 */
function WhyChooseUs() {
  return (
    <section className="why-choose-section" aria-label="আমাদের কেন বেছে নেবেন">
      <h2 className="section-heading section-heading--faint">
        আমাদের কেন বেছে নেবেন?
      </h2>
      <div className="heading-underline heading-underline--soft" aria-hidden="true">
        <span className="heading-underline__left" />
        <span className="heading-underline__right" />
      </div>
    </section>
  );
}

export default WhyChooseUs;
