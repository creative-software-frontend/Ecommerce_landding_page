import { LING_LONG_PRODUCT } from '../data/lingLongData';
import ProductGallery from '../components/ProductGallery';
import ProductInfo from '../components/ProductInfo';
import BenefitSection from '../components/BenefitSection';
import IngredientSection from '../components/IngredientSection';
import PromoBanner from '../components/PromoBanner';
import WhyChooseUs from '../components/WhyChooseUs';
import ReviewSection from '../components/ReviewSection';
import OrderForm from '../components/OrderForm';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import StickyBottomBar from '../components/StickyBottomBar';

/**
 * Pixel-accurate Ling Long Capsules product details page (/products/ling-long).
 */
function LingLongDetails() {
  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page">
      <main>
        {/* Section 1: Product Hero */}
        <section className="hero-section">
          <div className="hero-container">
            <ProductGallery
              images={LING_LONG_PRODUCT.images}
              productName={LING_LONG_PRODUCT.banglaTitle}
            />
            <ProductInfo
              product={LING_LONG_PRODUCT}
              onOrderClick={scrollToOrderForm}
            />
          </div>
        </section>

        {/* Section 2: Why Use This Product */}
        <BenefitSection />

        {/* Section 3: Natural Ingredients */}
        <IngredientSection />

        {/* Section 4: Dark Promotional Banner */}
        <PromoBanner
          blurImage={LING_LONG_PRODUCT.promoBlurBg}
          product={LING_LONG_PRODUCT}
          onOrderClick={scrollToOrderForm}
        />

        {/* Section 5: Why Choose Us */}
        <WhyChooseUs />

        {/* Section 6: Customer Reviews */}
        <ReviewSection onOrderClick={scrollToOrderForm} />

        {/* Section 7 & 8: Order Form & Trust Indicators */}
        <OrderForm product={LING_LONG_PRODUCT} />

        {/* Section 9: Contact Section */}
        <ContactSection phone={LING_LONG_PRODUCT.phone} />
      </main>

      {/* Section 10: Footer & Sticky Bottom Bar */}
      <Footer />
      <StickyBottomBar
        phone={LING_LONG_PRODUCT.phone}
        whatsappNumber={LING_LONG_PRODUCT.whatsappNumber}
        onOrderClick={scrollToOrderForm}
      />
    </div>
  );
}

export default LingLongDetails;
