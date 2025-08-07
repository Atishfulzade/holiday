import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || 'sk_test_your_stripe_secret_key',
  {
    apiVersion: '2023-10-16',
  }
);

export async function POST(request) {
  try {
    // Create products and prices for each plan
    const plans = [
      {
        name: 'Premium Plan',
        description: 'Perfect for growing businesses and applications',
        price: 2900, // $29.00 in cents
        interval: 'month',
        priceId: 'premium_monthly',
      },
      {
        name: 'Enterprise Plan',
        description: 'For businesses with high-volume needs',
        price: 9900, // $99.00 in cents
        interval: 'month',
        priceId: 'enterprise_monthly',
      },
    ];

    const createdPrices = [];

    for (const plan of plans) {
      // Create product
      const product = await stripe.products.create({
        name: plan.name,
        description: plan.description,
        metadata: {
          plan_type: plan.priceId,
        },
      });

      // Create price
      const price = await stripe.prices.create({
        unit_amount: plan.price,
        currency: 'usd',
        recurring: {
          interval: plan.interval,
        },
        product: product.id,
        metadata: {
          plan_type: plan.priceId,
        },
      });

      createdPrices.push({
        planName: plan.name,
        productId: product.id,
        priceId: price.id,
        amount: plan.price,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Prices created successfully',
      prices: createdPrices,
    });
  } catch (error) {
    console.error('Error creating prices:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
