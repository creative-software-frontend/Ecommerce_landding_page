import { Headphones, Lock, ShieldCheck, Truck } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/lingLongData';

const ICON_MAP = {
  original: ShieldCheck,
  privacy: Lock,
  cod: Truck,
  support: Headphones,
};

/**
 * Section 5: "আমাদের কেন বেছে নেবেন?" light-gray section with 4 static trust cards.
 */
function WhyChooseUs() {
  return (
    <section className="why-choose-section" aria-label="আমাদের কেন বেছে নেবেন">
      <div className="why-choose-container">
        <h2 className="section-heading">আমাদের কেন বেছে নেবেন?</h2>
        <div className="heading-underline heading-underline--dark" aria-hidden="true">
          <span className="heading-underline__left" />
          <span className="heading-underline__right" />
        </div>

        <div className="why-choose-grid">
          {WHY_CHOOSE_US.map((item) => {
            const IconComp = ICON_MAP[item.key] || ShieldCheck;
            return (
              <article key={item.key} className="why-choose-card">
                <div className="why-choose-icon" aria-hidden="true">
                  <IconComp size={16} strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="why-choose-title">{item.title}</h3>
                  <p className="why-choose-desc">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
