const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/**
 * Convert an integer or numeric string into Bengali digits (with optional comma grouping).
 */
export function toBengaliNumber(value, withCommas = true) {
  const num = Number(value);
  if (Number.isNaN(num)) return String(value ?? '');
  const formatted = withCommas ? num.toLocaleString('en-IN') : String(num);
  return formatted.replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

/**
 * Normalize Bengali digits to ASCII digits for phone validation.
 */
export function normalizeDigits(input) {
  return String(input || '').replace(/[০-৯]/g, (ch) => String(BENGALI_DIGITS.indexOf(ch)));
}

/**
 * Validate a Bangladeshi mobile number (013..019, 11 digits, optional +88 / 88 prefix).
 */
export function isValidBdPhone(phone) {
  const cleaned = normalizeDigits(phone).replace(/[\s\-()]/g, '');
  return /^(?:\+?88)?01[3-9]\d{8}$/.test(cleaned);
}
