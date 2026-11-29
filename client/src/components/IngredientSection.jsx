import { FileSpreadsheet, Leaf, Mountain, Sprout } from 'lucide-react';
import { INGREDIENTS } from '../data/lingLongData';

const ICON_MAP = {
  shilajit: Mountain,
  ashwagandha: Leaf,
  gokhru: Sprout,
  'safed-musli': FileSpreadsheet,
};

/**
 * Section 3: "শক্তিশালী প্রাকৃতিক উপাদান" with 4 ingredient cards in a horizontal row.
 */
function IngredientSection() {
  return (
    <section className="ingredients-section">
      <div className="ingredients-container">
        <h2 className="section-heading">শক্তিশালী প্রাকৃতিক উপাদান</h2>
        <p className="section-subtitle">
          বিশ্বস্ত হারবাল উপাদানের সমন্বয়ে তৈরি, যা পুরুষের শক্তি, স্ট্যামিনা ও আত্মবিশ্বাস বৃদ্ধিতে সহায়ক।
        </p>
        <div className="heading-underline heading-underline--soft" aria-hidden="true">
          <span className="heading-underline__left" />
          <span className="heading-underline__right" />
        </div>

        <div className="ingredients-grid">
          {INGREDIENTS.map((item) => {
            const IconComp = ICON_MAP[item.key] || Leaf;
            return (
              <article key={item.key} className="ingredient-card">
                <div className="ingredient-icon-circle">
                  <IconComp size={16} strokeWidth={2} />
                </div>
                <h3 className="ingredient-title">{item.title}</h3>
                <div className="ingredient-divider" aria-hidden="true" />
                <p className="ingredient-desc">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default IngredientSection;
