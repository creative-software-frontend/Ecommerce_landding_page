import { ArrowRight, Clock, ShoppingCart, Zap } from 'lucide-react';
import { toBengaliNumber } from '../utils/formatters';

/**
 * Special offer dark-brown card with golden border and CTA.
 */
function SpecialOffer({ product, onOrderClick }) {
  return (
    <section className="j-special-offer-section">
      <div className="j-special-offer-card">
        <div className="j-offer-icon-circle" aria-hidden="true">
          <Zap size={17} fill="currentColor" strokeWidth={2} />
        </div>

        <h2 className="j-offer-heading">🚨 আজকের জন্য বিশেষ ছাড়!</h2>

        <div className="j-offer-prices">
          <div className="j-offer-price-col">
            <span className="j-offer-price-label">রেগুলার প্রাইস</span>
            <span className="j-offer-regular-val">
              ৳ {toBengaliNumber(product.oldPrice)}
            </span>
          </div>

          <div className="j-offer-price-col">
            <span className="j-offer-price-label j-offer-price-label--gold">
              অফার প্রাইস
            </span>
            <span className="j-offer-sale-val">
              ৳ {toBengaliNumber(product.price)}
            </span>
          </div>
        </div>

        <div className="j-stock-pill">
          <Clock size={12} color="#dc2626" strokeWidth={2} />
          <span>স্টক দ্রুত ফুরিয়ে যাচ্ছে!</span>
        </div>

        <button type="button" onClick={onOrderClick} className="j-offer-cta-btn">
          <ShoppingCart size={15} strokeWidth={2.2} />
          <span>এখনই অর্ডার করুন</span>
          <ArrowRight size={14} strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
}

export default SpecialOffer;
