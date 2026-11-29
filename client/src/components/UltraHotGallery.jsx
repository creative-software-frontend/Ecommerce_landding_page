import { useState } from 'react';
import { ULTRA_HOT_HIGHLIGHTS } from '../data/ultraHotData';

/**
 * Left column of the Ultra Hot Capsules hero: main image, 5+1 thumbnail rows,
 * and 4 feature indicators underneath.
 */
function UltraHotGallery({ images, productName }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const visibleImages = images.slice(0, 6);
  const activeImage = visibleImages[selectedIdx] || visibleImages[0];

  const renderThumbButton = (imgSrc, idx) => {
    const isActive = idx === selectedIdx;
    return (
      <button
        key={idx}
        type="button"
        role="tab"
        aria-selected={isActive}
        aria-label={`View product image ${idx + 1}`}
        onClick={() => setSelectedIdx(idx)}
        className={`u-gallery-thumb-btn ${isActive ? 'u-gallery-thumb-btn--active' : ''}`}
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
      <div className="u-gallery-main-frame">
        <img src={activeImage} alt={productName} className="gallery-main-img" />
      </div>

      <div className="u-gallery-thumbs-grid" role="tablist" aria-label="Product image gallery">
        <div className="u-gallery-thumbs-row">
          {visibleImages.slice(0, 5).map((img, i) => renderThumbButton(img, i))}
        </div>
        {visibleImages.length > 5 && (
          <div className="u-gallery-thumbs-row">
            {visibleImages.slice(5, 6).map((img, i) => renderThumbButton(img, i + 5))}
          </div>
        )}
      </div>

      <div className="u-hero-highlights">
        {ULTRA_HOT_HIGHLIGHTS.map((item) => (
          <div key={item.num} className="hero-highlight-item">
            <span className="u-hero-highlight-num">{item.num}</span>
            <span className="u-hero-highlight-text">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UltraHotGallery;
