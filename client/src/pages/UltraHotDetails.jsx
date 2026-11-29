import { ULTRA_HOT_PRODUCT } from '../data/ultraHotData';
import UltraHotGallery from '../components/UltraHotGallery';
import UltraHotHero from '../components/UltraHotHero';
import ProblemSection from '../components/ProblemSection';
import WhyChooseSection from '../components/WhyChooseSection';
import AuthenticitySection from '../components/AuthenticitySection';
import UltraHotOrderForm from '../components/UltraHotOrderForm';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import StickyBottomBar from '../components/StickyBottomBar';

/**
 * Pixel-accurate Ultra Hot Capsules product details page (/products/ultra-hot).
 */
function UltraHotDetails() {
  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="ultrahot-page">
      <main>
        {/* Section 1: Hero */}
        <section className="u-hero-section">
          <div className="u-hero-container">
            <UltraHotGallery
              images={ULTRA_HOT_PRODUCT.images}
              productName={ULTRA_HOT_PRODUCT.name}
            />
            <UltraHotHero
              product={ULTRA_HOT_PRODUCT}
              onOrderClick={scrollToOrderForm}
            />
          </div>
        </section>

        {/* Section 2: Problem Section */}
        <ProblemSection />

        {/* Section 3: Why Choose ULTRAHOT */}
        <WhyChooseSection />

        {/* Section 4: Authenticity & Privacy */}
        <AuthenticitySection />

        {/* Section 5 & 6: Order Form & Trust Indicators */}
        <UltraHotOrderForm product={ULTRA_HOT_PRODUCT} />

        {/* Section 7: Dual Contact Cards */}
        <ContactSection
          phone={ULTRA_HOT_PRODUCT.phone}
          whatsappNumber={ULTRA_HOT_PRODUCT.whatsappNumber}
          variant="ultra-hot"
        />
      </main>

      {/* Section 8: Footer & Sticky Bottom Bar */}
      <Footer variant="ultra-hot" />
      <StickyBottomBar
        phone={ULTRA_HOT_PRODUCT.phone}
        whatsappNumber={ULTRA_HOT_PRODUCT.whatsappNumber}
        onOrderClick={scrollToOrderForm}
        variant="ultra-hot"
      />
    </div>
  );
}

export default UltraHotDetails;
