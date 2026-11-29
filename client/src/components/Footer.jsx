import { ChevronUp } from 'lucide-react';

/**
 * Copyright footer and floating red back-to-top button.
 */
function Footer({ variant = 'ling-long' }) {
  const footerClass =
    variant === 'jingseng'
      ? 'j-site-footer'
      : variant === 'ultra-hot'
        ? 'u-site-footer'
        : 'site-footer';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className={footerClass}>
        <p className="footer-text">© Power Zenox — সকল অধিকার সংরক্ষিত</p>
      </footer>

      <button
        type="button"
        onClick={scrollToTop}
        className="back-to-top-btn"
        aria-label="উপরে ফিরে যান"
      >
        <ChevronUp size={18} strokeWidth={2.4} />
      </button>
    </>
  );
}

export default Footer;
