import { ULTRA_HOT_PROBLEMS } from '../data/ultraHotData';

/**
 * Problem section: "আপনি কি নিয়মিত এই সমস্যাগুলোর মুখোমুখি হচ্ছেন?"
 */
function ProblemSection() {
  return (
    <section className="u-problem-section">
      <div className="u-problem-container">
        <h2 className="u-section-heading">
          আপনি কি নিয়মিত এই সমস্যাগুলোর মুখোমুখি
          <br />
          হচ্ছেন?
        </h2>
        <div className="u-heading-underline" aria-hidden="true">
          <span className="u-heading-underline__left" />
          <span className="u-heading-underline__right" />
        </div>

        <p className="u-problem-subtitle">
          মনে রাখবেন: কৃত্রিম বা কেমিক্যালযুক্ত তাৎক্ষণিক সমাধান আপনার শরীরের স্থায়ী ক্ষতি করতে পারে। আপনার প্রয়োজন
          প্রাকৃতিকভাবে ভেতর থেকে শক্তি রিচার্জ করা!
        </p>

        <div className="u-cards-grid-2">
          {ULTRA_HOT_PROBLEMS.map((item) => (
            <article key={item.num} className="u-problem-card">
              <div className="u-num-badge">{item.num}</div>
              <div>
                <h3 className="u-card-title">{item.title}</h3>
                <p className="u-card-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;
