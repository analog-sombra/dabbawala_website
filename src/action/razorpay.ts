'use server';

import Razorpay from 'razorpay';

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

interface CreateOrderData {
  amount: number;
  currency: string;
  receipt?: string;
  notes?: Record<string, string>;
}

export async function createRazorpayOrder(orderData: CreateOrderData) {
  try {
    const options = {
      amount: orderData.amount * 100, // Convert to paise
      currency: orderData.currency,
      receipt: orderData.receipt || `receipt_${Date.now()}`,
      notes: orderData.notes || {},
    };

    const order = await razorpay.orders.create(options);
    
    return {
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: 'Failed to create order',
    };
  }
}

export async function verifyRazorpayPayment(
  razorpay_payment_id: string,
  razorpay_order_id: string,
  razorpay_signature: string
) {
  try {
    const crypto = await import('crypto');
    const key_secret = process.env.RAZORPAY_KEY_SECRET || '';
    
    const generated_signature = crypto
      .createHmac('sha256', key_secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generated_signature === razorpay_signature) {
      return { success: true, message: 'Payment verified successfully' };
    } else {
      return { success: false, message: 'Payment verification failed' };
    }
  } catch (error) {
    return { success: false, message: 'Verification error' };
  }
}