'use client';

import { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import {
  Card,
  Button,
  Form,
  Input,
  message,
  Typography,
  Space,
  Alert,
} from 'antd';
import { CreditCardOutlined, LockOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#9e2146',
    },
  },
};

export default function PaymentForm({ plan, onSuccess, onError }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    try {
      const cardElement = elements.getElement(CardElement);

      // Create payment method
      const { error: paymentMethodError, paymentMethod } =
        await stripe.createPaymentMethod({
          type: 'card',
          card: cardElement,
          billing_details: {
            name: values.name,
            email: values.email,
            address: {
              line1: values.address,
              city: values.city,
              state: values.state,
              postal_code: values.zipCode,
              country: values.country || 'US',
            },
          },
        });

      if (paymentMethodError) {
        throw new Error(paymentMethodError.message);
      }

      // Create subscription
      const response = await fetch('/api/stripe/create-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: JSON.stringify({
          paymentMethodId: paymentMethod.id,
          priceId: plan.stripePriceId,
          customerInfo: {
            name: values.name,
            email: values.email,
            address: {
              line1: values.address,
              city: values.city,
              state: values.state,
              postal_code: values.zipCode,
              country: values.country || 'US',
            },
          },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Payment failed');
      }

      // Handle 3D Secure authentication if required
      if (result.requiresAction) {
        const { error: confirmError } = await stripe.confirmCardPayment(
          result.clientSecret
        );

        if (confirmError) {
          throw new Error(confirmError.message);
        }
      }

      message.success('Payment successful! Your subscription is now active.');
      onSuccess(result);
    } catch (error) {
      message.error(error.message || 'Payment failed. Please try again.');
      onError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      title="Payment Information"
      style={{ maxWidth: 500, margin: '0 auto' }}
    >
      <Alert
        message="Secure Payment"
        description="Your payment information is encrypted and secure. We use Stripe for payment processing."
        type="info"
        showIcon
        icon={<LockOutlined />}
        style={{ marginBottom: 24 }}
      />

      <Form form={form} onFinish={handleSubmit} layout="vertical" size="large">
        <Form.Item
          name="name"
          label="Full Name"
          rules={[{ required: true, message: 'Please enter your full name' }]}
        >
          <Input placeholder="John Doe" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Please enter a valid email' },
          ]}
        >
          <Input placeholder="john@example.com" />
        </Form.Item>

        <Form.Item label="Card Information" required>
          <div
            style={{
              padding: '12px',
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              background: '#fff',
            }}
          >
            <CardElement options={cardElementOptions} />
          </div>
        </Form.Item>

        <Form.Item
          name="address"
          label="Address"
          rules={[{ required: true, message: 'Please enter your address' }]}
        >
          <Input placeholder="123 Main St" />
        </Form.Item>

        <Space.Compact style={{ width: '100%' }}>
          <Form.Item
            name="city"
            label="City"
            style={{ width: '50%' }}
            rules={[{ required: true, message: 'Please enter your city' }]}
          >
            <Input placeholder="New York" />
          </Form.Item>
          <Form.Item
            name="state"
            label="State"
            style={{ width: '25%' }}
            rules={[{ required: true, message: 'State required' }]}
          >
            <Input placeholder="NY" />
          </Form.Item>
          <Form.Item
            name="zipCode"
            label="ZIP Code"
            style={{ width: '25%' }}
            rules={[{ required: true, message: 'ZIP required' }]}
          >
            <Input placeholder="10001" />
          </Form.Item>
        </Space.Compact>

        <div
          style={{
            marginTop: 24,
            padding: 16,
            background: '#f8f9fa',
            borderRadius: 6,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <Text>Plan:</Text>
            <Text strong>{plan.name}</Text>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <Text>Billing:</Text>
            <Text>Monthly</Text>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 16,
              fontWeight: 'bold',
            }}
          >
            <Text>Total:</Text>
            <Text>${plan.price}/month</Text>
          </div>
        </div>

        <Form.Item style={{ marginTop: 24 }}>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            disabled={!stripe}
            block
            size="large"
            icon={<CreditCardOutlined />}
          >
            Subscribe for ${plan.price}/month
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          By subscribing, you agree to our Terms of Service and Privacy Policy.
          <br />
          You can cancel your subscription at any time.
        </Text>
      </div>
    </Card>
  );
}
