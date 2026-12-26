import { ArrowRight, CheckCircle2, ShieldCheck, ShoppingCart } from 'lucide-react';
import { PROMO_FEATURES } from '../data/lingLongData';
import { toBengaliNumber } from '../utils/formatters';

/**
 * Section 4: Dark promotional banner with product showcase and key benefits.
 */
function PromoBanner({ blurImage, product, onOrderClick }) {
  const productImage = product?.promoImage || '/images/ling-long/ling-long-card.webp';
  const productName = product?.name || 'Ling Long Capsules';
  const price = product?.price ?? 1500;
  const oldPrice = product?.oldPrice ?? 2950;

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

        <div className="promo-visual">
          <div className="promo-product-frame">
            <span className="promo-original-badge">
              <ShieldCheck size={13} strokeWidth={2.2} />
              <span>১০০% অরিজিনাল</span>
            </span>
            <img
              src={productImage}
              alt={productName}
              className="promo-product-img"
            />
            <div className="promo-product-meta">
              <span className="promo-product-name">{productName}</span>
              <div className="promo-product-prices">
                <span className="promo-price-old">৳ {toBengaliNumber(oldPrice)}</span>
                <span className="promo-price-now">৳ {toBengaliNumber(price)}</span>
              </div>
            </div>
          </div>
        </div>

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
