import { useState } from 'react';
import { HERO_HIGHLIGHTS } from '../data/lingLongData';

/**
 * Left column of the product hero: main product image, selectable thumbnails,
 * and 4 feature indicators underneath. Supports both light ('ling-long') and
 * dark-gold ('jingseng') layouts.
 */
function ProductGallery({
  images,
  productName,
  highlights = HERO_HIGHLIGHTS,
  variant = 'ling-long',
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const isJingseng = variant === 'jingseng';
  const visibleImages = images.slice(0, 4);
  const activeImage = visibleImages[selectedIdx] || visibleImages[0];

  const renderThumbButton = (imgSrc, idx) => {
    const isActive = idx === selectedIdx;
    const baseClass = isJingseng ? 'j-gallery-thumb-btn' : 'gallery-thumb-btn';
    const activeClass = isJingseng
      ? 'j-gallery-thumb-btn--active'
      : 'gallery-thumb-btn--active';

    return (
      <button
        key={idx}
        type="button"
        role="tab"
        aria-selected={isActive}
        aria-label={`View product image ${idx + 1}`}
        onClick={() => setSelectedIdx(idx)}
        className={`${baseClass} ${isActive ? activeClass : ''}`}
      >
        <img
          src={imgSrc}
          alt={`${productName} thumbnail ${idx + 1}`}
          className="gallery-thumb-img"
        />
      </button>
    );
  };

  return (
    <div className="gallery-column">
      <div className={isJingseng ? 'j-gallery-main-frame' : 'gallery-main-frame'}>
        <img src={activeImage} alt={productName} className="gallery-main-img" />
      </div>

      {isJingseng ? (
        <div
          className="j-gallery-thumbs-grid"
          role="tablist"
          aria-label="Product image gallery"
        >
          <div className="j-gallery-thumbs-row">
            {visibleImages.map((img, i) => renderThumbButton(img, i))}
          </div>
        </div>
      ) : (
        <div
          className="gallery-thumbs"
          role="tablist"
          aria-label="Product image gallery"
        >
          {visibleImages.map((img, i) => renderThumbButton(img, i))}
        </div>
      )}

      <div className={isJingseng ? 'j-hero-highlights' : 'hero-highlights'}>
        {highlights.map((item) => (
          <div key={item.num} className="hero-highlight-item">
            <span
              className={
                isJingseng ? 'j-hero-highlight-num' : 'hero-highlight-num'
              }
            >
              {item.num}
            </span>
            <span
              className={
                isJingseng ? 'j-hero-highlight-text' : 'hero-highlight-text'
              }
            >
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;
