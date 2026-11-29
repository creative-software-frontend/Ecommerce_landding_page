import { Flame, Leaf, ShieldCheck, Zap } from 'lucide-react';
import { ULTRA_HOT_WHY_CHOOSE } from '../data/ultraHotData';

const ICON_MAP = {
  energy: { Icon: Zap, color: '#dc2626' },
  intimacy: { Icon: Flame, color: '#dc2626' },
  herbal: { Icon: Leaf, color: '#22c55e' },
  safe: { Icon: ShieldCheck, color: '#dc2626' },
};

/**
 * Why Choose ULTRAHOT section with 4 dark feature cards.
 */
function WhyChooseSection() {
  return (
    <section className="u-why-section">
      <div className="u-why-container">
        <div className="u-why-heading-wrap">
          <Leaf size={26} color="#22c55e" strokeWidth={2.2} style={{ marginTop: 4, flexShrink: 0 }} />
          <h2 className="u-section-heading">
            কেন আপনার প্রতিদিনের সঙ্গী হিসেবে
            <br />
            বেছে নেবেন ULTRAHOT?
          </h2>
        </div>

        <div className="u-heading-underline" aria-hidden="true">
          <span className="u-heading-underline__left" />
          <span className="u-heading-underline__right" />
        </div>

        <div className="u-cards-grid-2">
          {ULTRA_HOT_WHY_CHOOSE.map((item) => {
            const cfg = ICON_MAP[item.key] || ICON_MAP.energy;
            const IconComp = cfg.Icon;
            return (
              <article key={item.key} className="u-why-card">
                <div className="u-num-badge">
                  <IconComp size={15} color={cfg.color} strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="u-card-title">{item.title}</h3>
                  <p className="u-card-desc">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSection;
