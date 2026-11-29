import { BENEFITS } from '../data/lingLongData';

/**
 * Section 2: "কেন এই পণ্যটি ব্যবহার করবেন?" with 6 numbered benefit cards in a 2-column grid.
 */
function BenefitSection() {
  return (
    <section className="benefits-section">
      <div className="benefits-container">
        <h2 className="section-heading">কেন এই পণ্যটি ব্যবহার করবেন?</h2>
        <div className="heading-underline heading-underline--dark" aria-hidden="true">
          <span className="heading-underline__left" />
          <span className="heading-underline__right" />
        </div>

        <div className="benefits-grid">
          {BENEFITS.map((item) => (
            <article key={item.num} className="benefit-card">
              <div className="benefit-num-badge">{item.num}</div>
              <div>
                <h3 className="benefit-card-title">{item.title}</h3>
                <p className="benefit-card-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BenefitSection;
