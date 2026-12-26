import { Lock, ShieldCheck, Truck } from 'lucide-react';
import { JINGSENG_PROMO_TRUST } from '../data/jingsengData';

const ICON_MAP = {
  original: ShieldCheck,
  privacy: Lock,
  cod: Truck,
};

/**
 * Warm dark-brown trust & guarantee band between Special Offer and Order Form.
 */
function PromotionalSection() {
  return (
    <section className="j-promo-band-section" aria-label="বিশ্বাস ও গোপনীয়তার নিশ্চয়তা">
      <div className="j-promo-band-container">
        <h2 className="j-section-heading">বিশ্বাস ও গোপনীয়তার নিশ্চয়তা</h2>
        <div className="j-heading-underline" aria-hidden="true">
          <span className="j-heading-underline__left" />
          <span className="j-heading-underline__right" />
        </div>

        <div className="j-promo-trust-grid">
          {JINGSENG_PROMO_TRUST.map((item) => {
            const IconComp = ICON_MAP[item.key] || ShieldCheck;
            return (
              <article key={item.key} className="j-promo-trust-card">
                <div className="j-promo-trust-icon" aria-hidden="true">
                  <IconComp size={18} strokeWidth={2.2} />
                </div>
                <h3 className="j-promo-trust-title">{item.title}</h3>
                <p className="j-promo-trust-desc">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PromotionalSection;
