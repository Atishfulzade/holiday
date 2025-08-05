'use client';

import { Layout, Typography, Row, Col } from 'antd';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../../components/AppHeader';
import AppFooter from '../../components/AppFooter';
import SubscriptionManager from '../../components/SubscriptionManager';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function BillingPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');

    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ marginBottom: 24 }}>
            <Title level={2}>Billing & Subscription</Title>
            <Text type="secondary">
              Manage your subscription, payment methods, and billing history.
            </Text>
          </div>

          <Row gutter={[24, 24]}>
            <Col span={24}>
              <SubscriptionManager user={user} />
            </Col>
          </Row>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
