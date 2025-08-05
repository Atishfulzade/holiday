'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  Button,
  Typography,
  Tag,
  Space,
  Modal,
  message,
  Descriptions,
  Alert,
} from 'antd';
import {
  CreditCardOutlined,
  EditOutlined,
  StopOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import PaymentForm from './PaymentForm';
import StripeProvider from './StripeProvider';

const { Title, Text } = Typography;

export default function SubscriptionManager({ user }) {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchSubscription();
  }, []);

  const fetchSubscription = async () => {
    try {
      const response = await fetch('/api/stripe/subscription', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSubscription(data.subscription);
      }
    } catch (error) {
      console.error('Failed to fetch subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handleCancelSubscription = async () => {
    Modal.confirm({
      title: 'Cancel Subscription',
      content:
        "Are you sure you want to cancel your subscription? You'll lose access to premium features.",
      okText: 'Yes, Cancel',
      okType: 'danger',
      onOk: async () => {
        setActionLoading(true);
        try {
          const response = await fetch('/api/stripe/cancel-subscription', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
            },
          });

          if (response.ok) {
            message.success('Subscription cancelled successfully');
            fetchSubscription();
          } else {
            throw new Error('Failed to cancel subscription');
          }
        } catch (error) {
          message.error('Failed to cancel subscription');
        } finally {
          setActionLoading(false);
        }
      },
    });
  };

  const handleUpdatePaymentMethod = async () => {
    setActionLoading(true);
    try {
      const response = await fetch('/api/stripe/create-setup-intent', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });

      const { clientSecret } = await response.json();

      // Redirect to Stripe's hosted page for payment method update
      window.location.href = `https://billing.stripe.com/p/session/${clientSecret}`;
    } catch (error) {
      message.error('Failed to update payment method');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'green';
      case 'past_due':
        return 'orange';
      case 'canceled':
        return 'red';
      case 'incomplete':
        return 'blue';
      default:
        return 'gray';
    }
  };

  const plans = [
    {
      name: 'Startup',
      price: 29,
      stripePriceId: 'price_startup_monthly',
      features: ['10,000 requests/day', 'All countries', 'Email support'],
    },
    {
      name: 'Business',
      price: 99,
      stripePriceId: 'price_business_monthly',
      features: ['100,000 requests/day', 'Priority support', 'Webhooks'],
    },
    {
      name: 'Enterprise',
      price: 499,
      stripePriceId: 'price_enterprise_monthly',
      features: ['Unlimited requests', '24/7 support', 'Custom integrations'],
    },
  ];

  if (loading) {
    return <Card loading />;
  }

  return (
    <div>
      {subscription ? (
        <Card title="Current Subscription">
          <Descriptions column={1}>
            <Descriptions.Item label="Plan">
              <Space>
                <Text strong>{subscription.planName}</Text>
                <Tag color={getStatusColor(subscription.status)}>
                  {subscription.status.toUpperCase()}
                </Tag>
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="Price">
              <Text strong>${subscription.price}/month</Text>
            </Descriptions.Item>
            <Descriptions.Item label="Next Billing Date">
              {new Date(
                subscription.currentPeriodEnd * 1000
              ).toLocaleDateString()}
            </Descriptions.Item>
            <Descriptions.Item label="Payment Method">
              <Space>
                <Text>**** **** **** {subscription.paymentMethod?.last4}</Text>
                <Text type="secondary">
                  {subscription.paymentMethod?.brand?.toUpperCase()}
                </Text>
              </Space>
            </Descriptions.Item>
          </Descriptions>

          {subscription.status === 'past_due' && (
            <Alert
              message="Payment Failed"
              description="Your last payment failed. Please update your payment method to avoid service interruption."
              type="error"
              showIcon
              style={{ marginTop: 16, marginBottom: 16 }}
            />
          )}

          <div style={{ marginTop: 24 }}>
            <Space>
              <Button
                icon={<EditOutlined />}
                onClick={handleUpdatePaymentMethod}
                loading={actionLoading}
              >
                Update Payment Method
              </Button>
              <Button
                icon={<ReloadOutlined />}
                onClick={() => handleUpgrade(plans[1])}
              >
                Change Plan
              </Button>
              <Button
                danger
                icon={<StopOutlined />}
                onClick={handleCancelSubscription}
                loading={actionLoading}
                disabled={subscription.status === 'canceled'}
              >
                Cancel Subscription
              </Button>
            </Space>
          </div>
        </Card>
      ) : (
        <Card title="No Active Subscription">
          <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
            You're currently on the free plan. Upgrade to unlock more features
            and higher limits.
          </Text>
          <Button
            type="primary"
            icon={<CreditCardOutlined />}
            onClick={() => handleUpgrade(plans[0])}
          >
            Upgrade Now
          </Button>
        </Card>
      )}

      <Modal
        title="Subscribe to Plan"
        open={showPaymentModal}
        onCancel={() => setShowPaymentModal(false)}
        footer={null}
        width={600}
      >
        <StripeProvider>
          <PaymentForm
            plan={selectedPlan}
            onSuccess={(result) => {
              setShowPaymentModal(false);
              fetchSubscription();
            }}
            onError={(error) => {
              console.error('Payment error:', error);
            }}
          />
        </StripeProvider>
      </Modal>
    </div>
  );
}
