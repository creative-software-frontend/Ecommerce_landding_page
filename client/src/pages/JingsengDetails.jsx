import { useEffect } from 'react';
import { JINGSENG_HIGHLIGHTS, JINGSENG_PRODUCT } from '../data/jingsengData';
import ProductGallery from '../components/ProductGallery';
import JingsengHero from '../components/JingsengHero';
import ProductFeatures from '../components/ProductFeatures';
import SpecialOffer from '../components/SpecialOffer';
import PromotionalSection from '../components/PromotionalSection';
import OrderForm from '../components/OrderForm';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import StickyBottomBar from '../components/StickyBottomBar';

/**
 * Pixel-accurate JINGSENG PLUS product details page (/products/jingseng-plus).
 */
function JingsengDetails() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'JINGSENG PLUS | Power Zenox';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="jingseng-page">
      <main>
        {/* Section 1: Dark & Golden Product Hero */}
        <section className="j-hero-section">
          <div className="j-hero-container">
            <ProductGallery
              images={JINGSENG_PRODUCT.images}
              productName={JINGSENG_PRODUCT.name}
              highlights={JINGSENG_HIGHLIGHTS}
              variant="jingseng"
            />
            <JingsengHero
              product={JINGSENG_PRODUCT}
              onOrderClick={scrollToOrderForm}
            />
          </div>
        </section>

        {/* Section 2: Why JINGSENG PLUS? */}
        <ProductFeatures />

        {/* Section 3: Special Offer */}
        <SpecialOffer
          product={JINGSENG_PRODUCT}
          onOrderClick={scrollToOrderForm}
        />

        {/* Section 4: Promotional Band */}
        <PromotionalSection />

        {/* Section 5 & 6: Order Form & Trust Indicators */}
        <OrderForm product={JINGSENG_PRODUCT} variant="jingseng" />

        {/* Section 7: Contact Section */}
        <ContactSection phone={JINGSENG_PRODUCT.phone} variant="jingseng" />
      </main>

      {/* Section 8: Footer & Sticky Bottom Bar */}
      <Footer variant="jingseng" />
      <StickyBottomBar
        phone={JINGSENG_PRODUCT.phone}
        whatsappNumber={JINGSENG_PRODUCT.whatsappNumber}
        onOrderClick={scrollToOrderForm}
        variant="jingseng"
      />
    </div>
  );
}

export default JingsengDetails;
