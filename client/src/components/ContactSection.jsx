import { ArrowRight, MessageCircle, Phone } from 'lucide-react';

/**
 * Contact section supporting 'ling-long', 'jingseng', and 'ultra-hot' (dual cards).
 */
function ContactSection({
  phone,
  whatsappNumber = '8801780212230',
  variant = 'ling-long',
}) {
  const isJingseng = variant === 'jingseng';
  const isUltraHot = variant === 'ultra-hot';

  const sectionClass = isJingseng
    ? 'j-contact-section'
    : isUltraHot
      ? 'u-contact-section'
      : 'contact-section';

  const headingClass = isJingseng
    ? 'j-section-heading'
    : isUltraHot
      ? 'u-section-heading'
      : 'section-heading';

  const subtitleClass = isJingseng || isUltraHot ? 'j-section-subtitle' : 'section-subtitle';

  return (
    <section className={sectionClass}>
      <div className="contact-container">
        <h2 className={headingClass}>
          {isJingseng ? 'যেকোনো প্রয়োজনে যোগাযোগ করুন' : 'যোগাযোগ'}
        </h2>
        <p className={subtitleClass}>যেকোনো প্রয়োজনে আমাদের সাথে যোগাযোগ করুন</p>

        {isJingseng ? (
          <div className="j-heading-underline" aria-hidden="true">
            <span className="j-heading-underline__left" />
            <span className="j-heading-underline__right" />
          </div>
        ) : isUltraHot ? (
          <div className="u-heading-underline" aria-hidden="true">
            <span className="u-heading-underline__left" />
            <span className="u-heading-underline__right" />
          </div>
        ) : (
          <div className="heading-underline heading-underline--soft" aria-hidden="true">
            <span className="heading-underline__left" />
            <span className="heading-underline__right" />
          </div>
        )}

        <div className="contact-grid">
          <div
            className={
              isJingseng
                ? 'j-contact-card'
                : isUltraHot
                  ? 'u-contact-card'
                  : 'contact-card'
            }
          >
            <div
              className={
                isJingseng
                  ? 'j-contact-icon-circle'
                  : isUltraHot
                    ? 'u-contact-icon-gold'
                    : 'contact-icon-circle'
              }
              aria-hidden="true"
            >
              <Phone size={18} strokeWidth={2} />
            </div>
            <p
              className={
                isJingseng
                  ? 'j-contact-label'
                  : isUltraHot
                    ? 'u-contact-label'
                    : 'contact-card-label'
              }
            >
              সরাসরি কল করুন
            </p>
            <p
              className={
                isJingseng
                  ? 'j-contact-phone'
                  : isUltraHot
                    ? 'u-contact-phone-gold'
                    : 'contact-card-phone'
              }
            >
              {phone}
            </p>
            <a
              href={`tel:${phone}`}
              className={
                isJingseng
                  ? 'j-contact-call-btn'
                  : isUltraHot
                    ? 'u-contact-btn-yellow'
                    : 'contact-call-btn'
              }
            >
              <span>Call Now</span>
              <ArrowRight size={12} strokeWidth={2.2} />
            </a>
          </div>

          {isUltraHot && (
            <div className="u-contact-card">
              <div className="u-contact-icon-green" aria-hidden="true">
                <MessageCircle size={18} strokeWidth={2} />
              </div>
              <p className="u-contact-label">WhatsApp করুন</p>
              <p className="u-contact-phone-green">{whatsappNumber}</p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="u-contact-btn-green"
              >
                <span>Message Now</span>
                <ArrowRight size={12} strokeWidth={2.2} />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
