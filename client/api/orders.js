const BD_PHONE_REGEX = /^(?:\+?88)?01[3-9]\d{8}$/;

function normalizePhone(phone) {
  const bengaliDigits = '০১২৩৪৫৬৭৮৯';
  return String(phone || '')
    .replace(/[০-৯]/g, (ch) => String(bengaliDigits.indexOf(ch)))
    .replace(/[\s\-()]/g, '');
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({
        success: false,
        message: 'অনুগ্রহ করে সঠিক তথ্য প্রদান করুন।',
      });
    }
  }

  const {
    productId,
    productName,
    customerName,
    phone,
    address,
    deliveryArea,
    quantity,
    note,
  } = body || {};

  const cleanName = String(customerName || '').trim();
  const cleanPhone = normalizePhone(phone);
  const cleanAddress = String(address || '').trim();
  const qty = Number.parseInt(quantity, 10) || 1;
  const area = String(deliveryArea || 'inside').toLowerCase().includes('outside')
    ? 'outside'
    : 'inside';

  if (!cleanName || !cleanAddress) {
    return res.status(400).json({
      success: false,
      message: 'অনুগ্রহ করে নাম, মোবাইল নম্বর এবং ঠিকানা প্রদান করুন।',
    });
  }

  if (!BD_PHONE_REGEX.test(cleanPhone)) {
    return res.status(400).json({
      success: false,
      message: 'অনুগ্রহ করে সঠিক ১১ সংখ্যার মোবাইল নম্বর প্রদান করুন।',
    });
  }

  const unitPrice =
    productId === 'jingseng-plus'
      ? 1700
      : productId === 'ultra-hot'
        ? 1600
        : 1500;
  const deliveryCharge = area === 'outside' ? 130 : 70;
  const totalPrice = unitPrice * qty + deliveryCharge;

  const newOrder = {
    id: Date.now(),
    productId: productId || 'ling-long',
    productName: productName || 'প্রিমিয়াম কোয়ালিটি লিং লং ক্যাপসুল',
    customerName: cleanName,
    phone: cleanPhone,
    address: cleanAddress,
    deliveryArea: area,
    quantity: qty,
    note: String(note || '').trim(),
    totalPrice,
    persisted: false,
    storage: 'ephemeral',
    createdAt: new Date().toISOString(),
  };

  console.log('New order received:', newOrder);

  return res.status(201).json({
    success: true,
    message: 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!',
    persisted: false,
    order: newOrder,
  });
}
