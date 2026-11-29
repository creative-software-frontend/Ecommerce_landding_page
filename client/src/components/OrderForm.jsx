import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShieldCheck, ShoppingCart } from 'lucide-react';
import { API_URL } from '../config';
import { DELIVERY_OPTIONS } from '../data/lingLongData';
import { isValidBdPhone, normalizeDigits, toBengaliNumber } from '../utils/formatters';
import TrustIndicators from './TrustIndicators';

/**
 * Continuous checkout card inside dark background, supporting both Ling Long
 * light card and JINGSENG PLUS dark-charcoal/gold card variants.
 */
function OrderForm({ product, variant = 'ling-long' }) {
  const isJingseng = variant === 'jingseng';
  const isUltraHot = variant === 'ultra-hot';
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('inside');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const unitPrice = Number(product.price) || 1500;
  const selectedDelivery =
    DELIVERY_OPTIONS.find((opt) => opt.id === deliveryArea) || DELIVERY_OPTIONS[0];
  const subtotal = unitPrice * quantity;
  const deliveryCharge = selectedDelivery.fee;
  const totalPrice = subtotal + deliveryCharge;

  const validate = () => {
    const errors = {};
    if (!customerName.trim()) {
      errors.customerName = 'অনুগ্রহ করে আপনার সম্পূর্ণ নাম লিখুন।';
    }
    if (!phone.trim()) {
      errors.phone = 'অনুগ্রহ করে মোবাইল নম্বর লিখুন।';
    } else if (!isValidBdPhone(phone)) {
      errors.phone = 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।';
    }
    if (!address.trim()) {
      errors.address = 'অনুগ্রহ করে আপনার সম্পূর্ণ ঠিকানা লিখুন।';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    const cleanedPhone = normalizeDigits(phone).replace(/[\s\-()]/g, '');
    const hasConfiguredApi = Boolean(import.meta.env.VITE_API_URL);
    const isRemoteHost =
      typeof window !== 'undefined' &&
      window.location.hostname !== 'localhost' &&
      window.location.hostname !== '127.0.0.1';

    const finishFrontendOrder = (orderData = {}) => {
      setConfirmedOrder({
        orderId: orderData.id || 'PZ-1001',
        customerName: customerName.trim(),
        phone: cleanedPhone,
        quantity,
        totalPrice: orderData.totalPrice ?? totalPrice,
        persisted: Boolean(orderData.persisted),
        message:
          orderData.message ||
          'আপনার অর্ডার তথ্য গ্রহণ করা হয়েছে! (ফ্রন্টএন্ড প্রিভিউ)',
      });
      setCustomerName('');
      setPhone('');
      setAddress('');
      setNote('');
      setQuantity(1);
      setFieldErrors({});
    };

    if (!hasConfiguredApi && !isRemoteHost) {
      finishFrontendOrder({ persisted: false });
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          productName: product.banglaTitle || product.name,
          customerName: customerName.trim(),
          phone: cleanedPhone,
          address: address.trim(),
          deliveryArea: selectedDelivery.id,
          quantity,
          note: note.trim(),
          unitPrice,
          deliveryCharge,
          totalPrice,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json')
        ? await response.json()
        : null;

      if (!contentType.includes('application/json') || response.status === 404) {
        finishFrontendOrder({ persisted: false });
        return;
      }

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || 'অর্ডার পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
        );
      }

      finishFrontendOrder({
        id: result.order?.id,
        totalPrice: result.order?.totalPrice,
        persisted: Boolean(result.persisted),
        message: result.message,
      });
    } catch (err) {
      if (err instanceof TypeError) {
        finishFrontendOrder({ persisted: false });
      } else {
        setServerError(
          err.message || 'অর্ডার পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const sectionClass = isJingseng
    ? 'j-order-section'
    : isUltraHot
      ? 'u-order-section'
      : 'order-section';
  const cardClass = isJingseng
    ? 'j-order-card'
    : isUltraHot
      ? 'u-order-card'
      : 'order-card';
  const shieldClass = isJingseng
    ? 'j-order-shield-wrap'
    : isUltraHot
      ? 'u-order-shield-wrap'
      : 'order-shield-wrap';
  const headingClass = isJingseng
    ? 'j-order-heading'
    : isUltraHot
      ? 'u-order-heading'
      : 'order-heading';
  const subtitleClass = isJingseng
    ? 'j-order-subtitle'
    : isUltraHot
      ? 'u-order-subtitle'
      : 'order-subtitle';
  const priceBoxClass = isJingseng
    ? 'j-order-price-box'
    : isUltraHot
      ? 'u-order-price-box'
      : 'order-price-box';
  const priceLabelClass = isJingseng
    ? 'j-order-price-label'
    : isUltraHot
      ? 'u-order-price-label'
      : 'order-price-label';
  const priceAmountClass = isJingseng
    ? 'j-order-price-amount'
    : isUltraHot
      ? 'u-order-price-amount'
      : 'order-price-amount';
  const summaryBoxClass = isJingseng
    ? 'j-order-summary-box'
    : isUltraHot
      ? 'u-order-summary-box'
      : 'order-summary-box';
  const submitBtnClass = isJingseng
    ? 'j-order-submit-btn'
    : isUltraHot
      ? 'u-order-submit-btn'
      : 'order-submit-btn';

  return (
    <section id="order-form" className={sectionClass}>
      <div className={cardClass}>
        <div className={shieldClass} aria-hidden="true">
          <ShieldCheck size={22} strokeWidth={2} />
        </div>

        <h2 className={headingClass}>
          {isJingseng ? (
            <>
              আজই আপনার JINGSENG PLUS
              <br />
              অর্ডার করুন
            </>
          ) : isUltraHot ? (
            <>
              আজই আপনার ULTRAHOT অর্ডার
              <br />
              করুন
            </>
          ) : (
            'অর্ডার করুন'
          )}
        </h2>
        <p className={subtitleClass}>
          অর্ডার করার পর আমাদের প্রতিনিধি আপনাকে কল করে নিশ্চিত করবেন।
        </p>

        {confirmedOrder ? (
          <div className="order-success-box" role="status">
            <CheckCircle2 size={42} color="#16a34a" style={{ margin: '0 auto' }} />
            <h3 className="order-success-title">{confirmedOrder.message}</h3>
            <p className="order-success-desc">
              ধন্যবাদ, <strong>{confirmedOrder.customerName}</strong>! আপনার অর্ডার নম্বর{' '}
              <strong>#{confirmedOrder.orderId}</strong> (মোট মূল্য:{' '}
              <strong>৳ {toBengaliNumber(confirmedOrder.totalPrice)}</strong>)। আমাদের
              প্রতিনিধি শীঘ্রই {confirmedOrder.phone} নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন।
            </p>
            <button
              type="button"
              onClick={() => setConfirmedOrder(null)}
              className="order-reset-btn"
            >
              আরেকটি অর্ডার করুন
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className={priceBoxClass}>
              <div className="order-price-box-top">
                <span className={priceLabelClass}>পণ্যের মূল্য:</span>
                <span className={priceAmountClass}>
                  ৳ {toBengaliNumber(unitPrice)}
                </span>
              </div>
              <div className="order-price-box-bottom">
                <span className="order-payment-method">
                  <ShieldCheck size={13} strokeWidth={2} />
                  পেমেন্ট পদ্ধতি
                </span>
                <strong>ক্যাশ অন ডেলিভারি</strong>
              </div>
            </div>

            <div className="order-form-fields">
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="customerName" className="form-label">
                    আপনার নাম
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (fieldErrors.customerName) {
                        setFieldErrors((prev) => ({ ...prev, customerName: '' }));
                      }
                    }}
                    placeholder="সম্পূর্ণ নাম লিখুন"
                    className="form-input-pill"
                  />
                  {fieldErrors.customerName && (
                    <p className="field-error-text">{fieldErrors.customerName}</p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    মোবাইল নম্বর
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (fieldErrors.phone) {
                        setFieldErrors((prev) => ({ ...prev, phone: '' }));
                      }
                    }}
                    placeholder="01XXXXXXXXX"
                    className="form-input-pill"
                  />
                  {fieldErrors.phone && (
                    <p className="field-error-text">{fieldErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address" className="form-label">
                  সম্পূর্ণ ঠিকানা
                </label>
                <textarea
                  id="address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (fieldErrors.address) {
                      setFieldErrors((prev) => ({ ...prev, address: '' }));
                    }
                  }}
                  placeholder="বাসা, রোড, এলাকা ও জেলার নাম লিখুন"
                  className="form-textarea"
                />
                {fieldErrors.address && (
                  <p className="field-error-text">{fieldErrors.address}</p>
                )}
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="deliveryArea" className="form-label">
                    ডেলিভারি এলাকা
                  </label>
                  <select
                    id="deliveryArea"
                    value={deliveryArea}
                    onChange={(e) => setDeliveryArea(e.target.value)}
                    className="form-select-pill"
                  >
                    {DELIVERY_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <span className="form-label">পরিমাণ</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="qty-btn"
                      aria-label="পরিমাণ কমান"
                    >
                      <Minus size={14} strokeWidth={2.2} />
                    </button>
                    <span className="qty-value">{toBengaliNumber(quantity, false)}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="qty-btn"
                      aria-label="পরিমাণ বাড়ান"
                    >
                      <Plus size={14} strokeWidth={2.2} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="note" className="form-label">
                  অতিরিক্ত তথ্য <span className="form-label-optional">(ঐচ্ছিক)</span>
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="কোনো নির্দেশনা থাকলে লিখুন"
                  className="form-textarea"
                />
              </div>

              <div className={summaryBoxClass}>
                <div className="order-summary-line">
                  <span>পণ্যের মূল্য</span>
                  <span>৳ {toBengaliNumber(subtotal)}</span>
                </div>
                <div className="order-summary-line">
                  <span>ডেলিভারি চার্জ</span>
                  <span>৳ {toBengaliNumber(deliveryCharge)}</span>
                </div>
                <div className="order-summary-divider" />
                <div className="order-summary-total">
                  <span>মোট মূল্য</span>
                  <span className="order-summary-total-price">
                    ৳ {toBengaliNumber(totalPrice)}
                  </span>
                </div>
              </div>

              {serverError && (
                <p className="order-server-error" role="alert">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={submitBtnClass}
              >
                <ShoppingCart size={16} strokeWidth={2.2} />
                <span>
                  {submitting ? 'অর্ডার সম্পন্ন হচ্ছে...' : 'অর্ডার নিশ্চিত করুন'}
                </span>
              </button>

              <p className="order-cod-reassurance">
                <ShieldCheck size={13} strokeWidth={2} />
                <span>পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</span>
              </p>
            </div>
          </form>
        )}

        <TrustIndicators />
      </div>
    </section>
  );
}

export default OrderForm;
