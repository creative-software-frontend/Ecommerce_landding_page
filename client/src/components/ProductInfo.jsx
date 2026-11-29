import { ArrowRight, CheckCircle2, Phone, ShoppingCart, Truck, Zap } from 'lucide-react';
import { toBengaliNumber } from '../utils/formatters';

/**
 * Right column of the product hero: offer badge, title, description,
 * quality badges, price, primary order CTA, and phone link.
 */
function ProductInfo({ product, onOrderClick }) {
  return (
    <div className="product-info">
      <span className="offer-badge">
        <Zap size={12} fill="currentColor" strokeWidth={2} />
        সীমিত সময়ের অফার
      </span>

      <h1 className="product-title">{product.banglaTitle}</h1>

      <p className="product-desc">{product.shortDesc}</p>

      <div className="trust-pills">
        <span className="trust-pill">
          <CheckCircle2 size={15} color="#16a34a" strokeWidth={2.2} />
          ১০০% অরিজিনাল
        </span>
        <span className="trust-pill">
          <Truck size={15} color="#dc2626" strokeWidth={2.2} />
          সারা দেশে হোম ডেলিভারি
        </span>
      </div>

      <div className="price-cta-row">
        <div className="price-block">
          <div className="price-numbers">
            <span className="price-current">৳ {toBengaliNumber(product.price)}</span>
            {product.oldPrice > product.price && (
              <span className="price-old">৳ {toBengaliNumber(product.oldPrice)}</span>
            )}
          </div>
          <p className="price-cod-note">সারা বাংলাদেশ ক্যাশ অন ডেলিভারি</p>
        </div>

        <div className="cta-stack">
          <button
            type="button"
            onClick={onOrderClick}
            className="hero-order-btn"
          >
            <ShoppingCart size={14} strokeWidth={2.2} />
            <span>অর্ডার করুন</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>

          <a href={`tel:${product.phone}`} className="hero-call-link">
            <Phone size={13} strokeWidth={2.2} />
            <span>কল করুন</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductInfo;
