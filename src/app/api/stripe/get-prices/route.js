import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || 'sk_test_your_stripe_secret_key',
  {
    apiVersion: '2023-10-16',
  }
);

export async function GET() {
  try {
    // Get all prices
    const prices = await stripe.prices.list({
      active: true,
      expand: ['data.product'],
    });

    const formattedPrices = prices.data.map((price) => ({
      id: price.id,
      productId: price.product.id,
      productName: price.product.name,
      unitAmount: price.unit_amount,
      currency: price.currency,
      interval: price.recurring?.interval,
      metadata: price.metadata,
    }));

    return NextResponse.json({
      success: true,
      prices: formattedPrices,
    });
  } catch (error) {
    console.error('Error fetching prices:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
