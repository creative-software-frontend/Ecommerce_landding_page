import { ArrowRight, ShoppingCart, Star } from 'lucide-react';
import { REVIEWS } from '../data/lingLongData';

/**
 * Section 6: Customer reviews section with 2 review cards and centered red CTA.
 */
function ReviewSection({ onOrderClick }) {
  return (
    <section className="reviews-section">
      <div className="reviews-container">
        <h2 className="section-heading section-heading--faint">গ্রাহকের মতামত</h2>
        <div className="heading-underline heading-underline--soft" aria-hidden="true">
          <span className="heading-underline__left" />
          <span className="heading-underline__right" />
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <article key={review.name} className="review-card">
              <div className="review-header">
                <div className="review-avatar" aria-hidden="true">
                  {review.initial}
                </div>
                <div>
                  <h3 className="review-name">{review.name}</h3>
                  <p className="review-location">{review.location}</p>
                </div>
              </div>

              <div className="review-stars" aria-label="৫ স্টার রেটিং">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={13} fill="#16a34a" color="#16a34a" />
                ))}
              </div>

              <p className="review-quote">{review.quote}</p>
            </article>
          ))}
        </div>

        <div className="reviews-cta-wrap">
          <button
            type="button"
            onClick={onOrderClick}
            className="reviews-cta-btn"
          >
            <ShoppingCart size={15} strokeWidth={2.2} />
            <span>এখনই অর্ডার করুন</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ReviewSection;
