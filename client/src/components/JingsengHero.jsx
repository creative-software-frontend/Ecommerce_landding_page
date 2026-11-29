import { ArrowRight, CheckCircle2, Phone, ShoppingCart, Truck, Zap } from 'lucide-react';
import { toBengaliNumber } from '../utils/formatters';

/**
 * Right column of the JINGSENG PLUS dark & golden hero section.
 */
function JingsengHero({ product, onOrderClick }) {
  return (
    <div className="j-product-info">
      <span className="j-offer-badge">
        <Zap size={12} fill="currentColor" strokeWidth={2} />
        আজকের বিশেষ অফার
      </span>

      <h1 className="j-product-title">{product.banglaTitle}</h1>

      <p className="j-product-desc">{product.shortDesc}</p>

      <div className="j-trust-pills">
        <span className="j-trust-pill">
          <CheckCircle2 size={15} color="#22c55e" strokeWidth={2.2} />
          ১০০% অরিজিনাল
        </span>
        <span className="j-trust-pill">
          <Truck size={15} color="#dc2626" strokeWidth={2.2} />
          সারা দেশে হোম ডেলিভারি
        </span>
      </div>

      <div className="j-price-cta-row">
        <div className="price-block">
          <div className="price-numbers">
            <span className="j-price-current">৳ {toBengaliNumber(product.price)}</span>
            {product.oldPrice > product.price && (
              <span className="j-price-old">৳ {toBengaliNumber(product.oldPrice)}</span>
            )}
          </div>
          <p className="j-price-cod-note">সারা বাংলাদেশ ক্যাশ অন ডেলিভারি</p>
        </div>

        <div className="j-cta-stack">
          <button type="button" onClick={onOrderClick} className="j-gold-btn">
            <ShoppingCart size={14} strokeWidth={2.2} />
            <span>অর্ডার করুন</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>

          <a href={`tel:${product.phone}`} className="j-call-btn">
            <Phone size={13} strokeWidth={2.2} />
            <span>কল করুন</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default JingsengHero;
