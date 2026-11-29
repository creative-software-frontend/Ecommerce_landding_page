import { ArrowRight, CheckCircle2, Phone, ShoppingCart, Truck, Zap } from 'lucide-react';
import { toBengaliNumber } from '../utils/formatters';

/**
 * Right column of the Ultra Hot Capsules hero section.
 */
function UltraHotHero({ product, onOrderClick }) {
  return (
    <div className="u-product-info">
      <span className="u-offer-badge">
        <Zap size={12} fill="currentColor" strokeWidth={2} />
        সীমিত সময়ের অফার
      </span>

      <h1 className="u-product-title">{product.banglaTitle}</h1>

      <p className="u-product-desc">{product.shortDesc}</p>

      <div className="u-trust-pills">
        <span className="u-trust-pill">
          <CheckCircle2 size={15} color="#22c55e" strokeWidth={2.2} />
          ১০০% অরিজিনাল
        </span>
        <span className="u-trust-pill">
          <Truck size={15} color="#dc2626" strokeWidth={2.2} />
          সারা দেশে হোম ডেলিভারি
        </span>
      </div>

      <div className="u-price-cta-row">
        <div className="price-block">
          <div className="price-numbers">
            <span className="u-price-current">৳ {toBengaliNumber(product.price)}</span>
            {product.oldPrice > product.price && (
              <span className="u-price-old">৳ {toBengaliNumber(product.oldPrice)}</span>
            )}
          </div>
          <p className="u-price-cod-note">সারা বাংলাদেশ ক্যাশ অন ডেলিভারি</p>
        </div>

        <div className="u-cta-stack">
          <button type="button" onClick={onOrderClick} className="u-gold-btn">
            <ShoppingCart size={14} strokeWidth={2.2} />
            <span>অর্ডার করুন</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>

          <a href={`tel:${product.phone}`} className="u-call-btn">
            <Phone size={13} strokeWidth={2.2} />
            <span>কল করুন</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default UltraHotHero;
