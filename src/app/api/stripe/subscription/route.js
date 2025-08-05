import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || 'sk_test_your_stripe_secret_key',
  {
    apiVersion: '2023-10-16',
  }
);

export async function GET(request) {
  try {
    const authHeader = request.headers.get('authorization');

    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user from token (mock implementation)
    const userId = 'user_123';
    const userEmail = 'user@example.com';

    // Find customer by email
    const customers = await stripe.customers.list({
      email: userEmail,
      limit: 1,
    });

    if (customers.data.length === 0) {
      return NextResponse.json({ subscription: null });
    }

    const customer = customers.data[0];

    // Get active subscriptions
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.id,
      status: 'all',
      limit: 1,
    });

    if (subscriptions.data.length === 0) {
      return NextResponse.json({ subscription: null });
    }

    const subscription = subscriptions.data[0];

    // Get payment method details
    let paymentMethod = null;
    if (subscription.default_payment_method) {
      paymentMethod = await stripe.paymentMethods.retrieve(
        subscription.default_payment_method
      );
    }

    // Get price details
    const price = await stripe.prices.retrieve(
      subscription.items.data[0].price.id
    );

    const subscriptionData = {
      id: subscription.id,
      status: subscription.status,
      planName: getPlanName(price.id),
      price: price.unit_amount / 100,
      currency: price.currency,
      currentPeriodStart: subscription.current_period_start,
      currentPeriodEnd: subscription.current_period_end,
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      paymentMethod: paymentMethod
        ? {
            last4: paymentMethod.card.last4,
            brand: paymentMethod.card.brand,
            expMonth: paymentMethod.card.exp_month,
            expYear: paymentMethod.card.exp_year,
          }
        : null,
    };

    return NextResponse.json({ subscription: subscriptionData });
  } catch (error) {
    console.error('Stripe error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

function getPlanName(priceId) {
  const planMap = {
    price_startup_monthly: 'Startup',
    price_business_monthly: 'Business',
    price_enterprise_monthly: 'Enterprise',
  };
  return planMap[priceId] || 'Unknown Plan';
}
