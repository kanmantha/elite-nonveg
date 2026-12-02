import crypto from 'crypto';

export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  const secret = process.env.RAZORPAY_KEY_SECRET || '';
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  return expected === signature;
}

export function createMockPaymentOrder({ amount, currency='INR', receipt }) {
  return { id: `order_${crypto.randomUUID().slice(0,12)}`, amount, currency, receipt, status: 'created', provider: process.env.RAZORPAY_KEY_ID ? 'razorpay' : 'mock' };
}
