'use client';

import {
  Layout,
  Card,
  Button,
  Typography,
  Row,
  Col,
  List,
  Tag,
  Switch,
  Space,
  Modal,
  message,
} from 'antd';
import {
  CheckOutlined,
  CrownOutlined,
  RocketOutlined,
  StarOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';
import StripeProvider from '../components/StripeProvider';
import PaymentForm from '../components/PaymentForm';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [stripePrices, setStripePrices] = useState({});

  useEffect(() => {
    fetchStripePrices();
  }, []);

  const fetchStripePrices = async () => {
    try {
      const response = await fetch('/api/stripe/get-prices');
      const data = await response.json();

      if (data.success) {
        // Create a mapping of plan types to price IDs
        const priceMapping = {};
        data.prices.forEach((price) => {
          if (price.metadata?.plan_type) {
            priceMapping[price.metadata.plan_type] = price.id;
          }
        });
        setStripePrices(priceMapping);
      }
    } catch (error) {
      console.error('Error fetching Stripe prices:', error);
    }
  };

  const plans = [
    {
      name: 'Basic',
      price: 0,
      annualPrice: 0,
      stripePriceId: null,
      icon: <StarOutlined />,
      color: '#52c41a',
      popular: false,
      description: 'Perfect for individual developers and small projects',
      features: [
        '100 requests/day',
        '1,000 requests/month',
        'All countries (100+)',
        'Email support',
      ],
    },
    {
      name: 'Premium',
      price: 29,
      annualPrice: 25,
      stripePriceId: stripePrices.premium_monthly,
      icon: <RocketOutlined />,
      color: '#1890ff',
      popular: true,
      description: 'Great for growing businesses and applications',
      features: [
        '1,000 requests/day',
        '10,000 requests/month',
        'All countries (100+)',
        'Email support',
        'Basic analytics',
      ],
    },
    {
      name: 'Enterprise',
      price: 99,
      annualPrice: 85,
      stripePriceId: stripePrices.enterprise_monthly,
      icon: <CrownOutlined />,
      color: '#722ed1',
      popular: false,
      description: 'For businesses with high-volume needs',
      features: [
        '10,000 requests/day',
        '100,000 requests/month',
        'All countries (100+)',
        'Priority support',
        'Basic analytics',
      ],
    },
  ];

  const handleSubscribe = (plan) => {
    if (plan.price === 0) {
      // Redirect to free signup
      window.location.href = '/auth/register';
    } else if (!plan.stripePriceId) {
      message.error(
        'Pricing information not available. Please try again later.'
      );
    } else {
      // Show payment modal
      setSelectedPlan(plan);
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = (result) => {
    setShowPaymentModal(false);
    // Redirect to dashboard or success page
    window.location.href = '/dashboard';
  };

  const handlePaymentError = (error) => {
    console.error('Payment error:', error);
  };

  return (
    <Layout>
      <AppHeader />
      <Content style={{ padding: '24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <Title level={1}>Simple, Transparent Pricing</Title>
            <Text style={{ fontSize: '1.1rem', color: '#666' }}>
              Choose the perfect plan for your needs. Upgrade or downgrade at
              any time.
            </Text>

            <div style={{ marginTop: 32 }}>
              <Space>
                <Text>Monthly</Text>
                <Switch
                  checked={isAnnual}
                  onChange={setIsAnnual}
                  style={{ margin: '0 8px' }}
                />
                <Text>Annual</Text>
                <Tag color="green">Save up to 20%</Tag>
              </Space>
            </div>
          </div>

          {/* Setup Notice */}
          {Object.keys(stripePrices).length === 0 && (
            <Card
              style={{
                marginBottom: 24,
                background: '#fff7e6',
                border: '1px solid #ffd591',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <Text>
                  <strong>Setup Required:</strong> Stripe prices need to be
                  created first.{' '}
                  <Button
                    type="link"
                    onClick={async () => {
                      try {
                        const response = await fetch(
                          '/api/stripe/create-prices',
                          { method: 'POST' }
                        );
                        const data = await response.json();
                        if (data.success) {
                          message.success('Prices created successfully!');
                          fetchStripePrices();
                        }
                      } catch (error) {
                        message.error('Failed to create prices');
                      }
                    }}
                  >
                    Click here to create them
                  </Button>
                </Text>
              </div>
            </Card>
          )}

          {/* Pricing Cards */}
          <Row gutter={[32, 32]} justify="center">
            {plans.map((plan, index) => (
              <Col xs={24} sm={12} lg={8} key={index}>
                <Card
                  className="pricing-card"
                  style={{
                    height: '100%',
                    position: 'relative',
                    border: plan.popular
                      ? `2px solid ${plan.color}`
                      : '1px solid #f0f0f0',
                    textAlign: 'center',
                  }}
                >
                  {plan.popular && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -12,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: plan.color,
                        color: 'white',
                        padding: '4px 16px',
                        borderRadius: 12,
                        fontSize: '12px',
                        fontWeight: 'bold',
                      }}
                    >
                      MOST POPULAR
                    </div>
                  )}

                  <div style={{ marginBottom: 24 }}>
                    <div
                      style={{
                        fontSize: 48,
                        color: plan.color,
                        marginBottom: 16,
                      }}
                    >
                      {plan.icon}
                    </div>
                    <Title level={2} style={{ marginBottom: 8 }}>
                      {plan.name}
                    </Title>
                    <Text
                      type="secondary"
                      style={{ display: 'block', marginBottom: 24 }}
                    >
                      {plan.description}
                    </Text>

                    <div style={{ marginBottom: 32 }}>
                      <span
                        style={{
                          fontSize: '3rem',
                          fontWeight: 'bold',
                          color: plan.color,
                        }}
                      >
                        ${isAnnual ? plan.annualPrice : plan.price}
                      </span>
                      <span style={{ color: '#666', fontSize: '1.2rem' }}>
                        {plan.price === 0 ? '' : '/month'}
                      </span>
                      {isAnnual && plan.price > 0 && (
                        <div
                          style={{
                            fontSize: '14px',
                            color: '#666',
                            marginTop: 4,
                          }}
                        >
                          Billed annually
                        </div>
                      )}
                    </div>

                    <Button
                      type={plan.popular ? 'primary' : 'default'}
                      size="large"
                      block
                      onClick={() => handleSubscribe(plan)}
                      disabled={plan.price > 0 && !plan.stripePriceId}
                      style={{
                        background: plan.popular ? plan.color : undefined,
                        borderColor: plan.popular ? plan.color : undefined,
                        height: '48px',
                        fontSize: '16px',
                        marginBottom: 32,
                      }}
                    >
                      {plan.price === 0
                        ? 'Get Started Free'
                        : 'Start Free Trial'}
                    </Button>
                  </div>

                  <div style={{ textAlign: 'left' }}>
                    <List
                      size="large"
                      dataSource={plan.features}
                      renderItem={(item) => (
                        <List.Item
                          style={{ padding: '12px 0', border: 'none' }}
                        >
                          <CheckOutlined
                            style={{
                              color: '#52c41a',
                              marginRight: 12,
                              fontSize: '16px',
                            }}
                          />
                          <Text style={{ fontSize: '16px' }}>{item}</Text>
                        </List.Item>
                      )}
                    />
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          {/* FAQ Section */}
          <div style={{ marginTop: 80, textAlign: 'center' }}>
            <Title level={2}>Frequently Asked Questions</Title>
            <Row gutter={[24, 24]} style={{ marginTop: 32 }}>
              <Col xs={24} md={12}>
                <Card>
                  <Title level={4}>What happens if I exceed my limits?</Title>
                  <Text>
                    We'll send you notifications when you approach your limits.
                    You can upgrade your plan anytime to avoid service
                    interruption.
                  </Text>
                </Card>
              </Col>
              <Col xs={24} md={12}>
                <Card>
                  <Title level={4}>Can I change plans anytime?</Title>
                  <Text>
                    Yes! You can upgrade or downgrade your plan at any time.
                    Changes take effect immediately with prorated billing.
                  </Text>
                </Card>
              </Col>
              <Col xs={24} md={12}>
                <Card>
                  <Title level={4}>Do you offer refunds?</Title>
                  <Text>
                    We offer a 30-day money-back guarantee for all paid plans.
                    Contact support if you're not satisfied.
                  </Text>
                </Card>
              </Col>
              <Col xs={24} md={12}>
                <Card>
                  <Title level={4}>Is there a free trial?</Title>
                  <Text>
                    Yes! All paid plans come with a 14-day free trial. No credit
                    card required to start.
                  </Text>
                </Card>
              </Col>
            </Row>
          </div>

          {/* CTA Section */}
          <div
            style={{
              marginTop: 80,
              textAlign: 'center',
              background: '#f8f9fa',
              padding: '48px 24px',
              borderRadius: 8,
            }}
          >
            <Title level={2}>Ready to get started?</Title>
            <Text
              style={{ fontSize: '1.1rem', display: 'block', marginBottom: 24 }}
            >
              Join thousands of developers using our Holiday API
            </Text>
            <Space size="large">
              <Link href="/auth/register">
                <Button type="primary" size="large">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/docs">
                <Button size="large">View Documentation</Button>
              </Link>
            </Space>
          </div>
        </div>
      </Content>
      <AppFooter />

      {/* Payment Modal */}
      <Modal
        title={`Subscribe to ${selectedPlan?.name} Plan`}
        open={showPaymentModal}
        onCancel={() => setShowPaymentModal(false)}
        footer={null}
        width={600}
        destroyOnClose
      >
        {selectedPlan && (
          <StripeProvider>
            <PaymentForm
              plan={selectedPlan}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />
          </StripeProvider>
        )}
      </Modal>
    </Layout>
  );
}
