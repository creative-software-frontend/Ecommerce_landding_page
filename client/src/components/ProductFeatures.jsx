import { Leaf, PackageCheck, ShieldCheck, Zap } from 'lucide-react';
import { JINGSENG_FEATURES } from '../data/jingsengData';

const FEATURE_ICONS = {
  herbal: Leaf,
  energy: Zap,
  capsule: ShieldCheck,
  delivery: PackageCheck,
};

/**
 * "কেন JINGSENG PLUS?" dark & golden section with static feature cards.
 */
function ProductFeatures() {
  return (
    <section className="j-why-section" aria-label="কেন JINGSENG PLUS">
      <div className="j-why-container">
        <h2 className="j-section-heading">কেন JINGSENG PLUS?</h2>
        <div className="j-heading-underline" aria-hidden="true">
          <span className="j-heading-underline__left" />
          <span className="j-heading-underline__right" />
        </div>

        <div className="j-features-grid">
          {JINGSENG_FEATURES.map((item) => {
            const IconComp = FEATURE_ICONS[item.key] || Zap;
            return (
              <article key={item.key} className="j-feature-card">
                <div className="j-feature-icon" aria-hidden="true">
                  <IconComp size={16} strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="j-feature-title">{item.title}</h3>
                  <p className="j-feature-desc">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProductFeatures;
