import { ArrowRight, CheckCircle2, ShoppingCart } from 'lucide-react';
import { PROMO_FEATURES } from '../data/lingLongData';

/**
 * Section 4: Dark promotional banner spanning PDF pages 1 and 2 seamlessly.
 */
function PromoBanner({ blurImage, onOrderClick }) {
  return (
    <section className="promo-section">
      <div className="promo-card">
        <img
          src={blurImage}
          alt=""
          aria-hidden="true"
          className="promo-blur-bg"
        />
        <div className="promo-gradient-overlay" aria-hidden="true" />

        <div className="promo-content">
          <h2 className="promo-heading">
            দুর্বলতা ও ক্লান্তি কাটিয়ে ফিরে পান
            <br />
            আপনার আসল আত্মবিশ্বাস
          </h2>

          <div className="promo-highlight-box">
            <p className="promo-highlight-label">আত্মবিশ্বাসের সাথে খেলতে থাকুন</p>
            <p className="promo-highlight-value">৪০ মিনিটেরও বেশি সময়</p>
          </div>

          <ul className="promo-checklist">
            {PROMO_FEATURES.map((feat) => (
              <li key={feat} className="promo-checklist-item">
                <CheckCircle2 size={14} color="#16a34a" strokeWidth={2} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onOrderClick}
            className="promo-cta-btn"
          >
            <ShoppingCart size={16} strokeWidth={2.2} />
            <span>এখনই অর্ডার করুন</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
