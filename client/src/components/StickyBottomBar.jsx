import { MessageCircle, PhoneCall, ShoppingCart } from 'lucide-react';

/**
 * Fixed bottom action bar with Call, WhatsApp, and Order Now buttons.
 */
function StickyBottomBar({
  phone,
  whatsappNumber,
  onOrderClick,
  variant = 'ling-long',
}) {
  const isJingseng = variant === 'jingseng';
  const isUltraHot = variant === 'ultra-hot';

  const barClass = isJingseng
    ? 'j-sticky-bottom-bar'
    : isUltraHot
      ? 'u-sticky-bottom-bar'
      : 'sticky-bottom-bar';

  const callClass = isJingseng
    ? 'j-sticky-action-light'
    : isUltraHot
      ? 'u-sticky-action-light'
      : 'sticky-action-light';

  const waClass = isJingseng
    ? 'j-sticky-action-light j-sticky-action-whatsapp'
    : isUltraHot
      ? 'u-sticky-action-light u-sticky-action-whatsapp'
      : 'sticky-action-light sticky-action-whatsapp';

  const orderClass = isJingseng
    ? 'j-sticky-action-order'
    : isUltraHot
      ? 'u-sticky-action-order'
      : 'sticky-action-order';

  return (
    <div className={barClass} role="region" aria-label="Quick actions">
      <div className="sticky-bottom-inner">
        <a href={`tel:${phone}`} className={callClass}>
          <PhoneCall size={13} strokeWidth={2} />
          <span>কল</span>
        </a>

        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className={waClass}
        >
          <MessageCircle size={13} strokeWidth={2} />
          <span>WhatsApp</span>
        </a>

        <button type="button" onClick={onOrderClick} className={orderClass}>
          <ShoppingCart size={14} strokeWidth={2.2} />
          <span>অর্ডার করুন</span>
        </button>
      </div>
    </div>
  );
}

export default StickyBottomBar;
