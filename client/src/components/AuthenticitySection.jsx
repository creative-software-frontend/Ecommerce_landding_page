import { ULTRA_HOT_AUTHENTICITY } from '../data/ultraHotData';

/**
 * Authenticity & privacy section: "অরিজিনালিটি ও গোপনীয়তা".
 */
function AuthenticitySection() {
  return (
    <section className="u-auth-section">
      <div className="u-auth-container">
        <h2 className="u-section-heading">অরিজিনালিটি ও গোপনীয়তা</h2>
        <div className="u-heading-underline" aria-hidden="true">
          <span className="u-heading-underline__left" />
          <span className="u-heading-underline__right" />
        </div>

        <div className="u-auth-grid">
          {ULTRA_HOT_AUTHENTICITY.map((item) => (
            <article key={item.num} className="u-auth-card">
              <div className="u-num-badge">{item.num}</div>
              <div>
                <h3 className="u-card-title">
                  <span aria-hidden="true" style={{ marginRight: 6 }}>
                    {item.icon}
                  </span>
                  {item.title}
                </h3>
                <p className="u-card-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AuthenticitySection;
