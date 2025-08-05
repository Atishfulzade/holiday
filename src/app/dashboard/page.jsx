'use client';

import {
  Layout,
  Card,
  Row,
  Col,
  Statistic,
  Typography,
  Table,
  Tag,
  Space,
  Button,
  Progress,
} from 'antd';
import {
  ApiOutlined,
  EyeOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');

    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
    setLoading(false);
  }, [router]);

  const mockUsageData = [
    {
      key: '1',
      endpoint: '/holidays',
      method: 'GET',
      requests: 1250,
      lastUsed: '2024-01-15 14:30:00',
      status: 'success',
    },
    {
      key: '2',
      endpoint: '/countries',
      method: 'GET',
      requests: 45,
      lastUsed: '2024-01-15 12:15:00',
      status: 'success',
    },
    {
      key: '3',
      endpoint: '/holidays/us-christmas-2024',
      method: 'GET',
      requests: 23,
      lastUsed: '2024-01-15 09:45:00',
      status: 'success',
    },
  ];

  const columns = [
    {
      title: 'Endpoint',
      dataIndex: 'endpoint',
      key: 'endpoint',
      render: (text, record) => (
        <Space>
          <Tag color={record.method === 'GET' ? 'green' : 'blue'}>
            {record.method}
          </Tag>
          <Text code>{text}</Text>
        </Space>
      ),
    },
    {
      title: 'Requests',
      dataIndex: 'requests',
      key: 'requests',
      sorter: (a, b) => a.requests - b.requests,
    },
    {
      title: 'Last Used',
      dataIndex: 'lastUsed',
      key: 'lastUsed',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'success' ? 'green' : 'red'}>
          {status === 'success' ? (
            <CheckCircleOutlined />
          ) : (
            <ClockCircleOutlined />
          )}
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ];

  const getSubscriptionLimits = (subscription) => {
    const limits = {
      basic: { daily: 100, monthly: 1000 },
      startup: { daily: 10000, monthly: 300000 },
      business: { daily: 100000, monthly: 3000000 },
      enterprise: { daily: 'Unlimited', monthly: 'Unlimited' },
    };
    return limits[subscription] || limits.basic;
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  const limits = getSubscriptionLimits(user?.subscription);
  const currentUsage = { daily: 1318, monthly: 15420 };

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 24 }}>
            <Title level={2}>Dashboard</Title>
            <Text type="secondary">
              Welcome back! Here's your API usage overview.
            </Text>
          </div>

          {/* Stats Cards */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Requests Today"
                  value={currentUsage.daily}
                  prefix={<ApiOutlined />}
                  suffix={
                    limits.daily !== 'Unlimited' ? `/ ${limits.daily}` : ''
                  }
                />
                {limits.daily !== 'Unlimited' && (
                  <Progress
                    percent={Math.round(
                      (currentUsage.daily / limits.daily) * 100
                    )}
                    size="small"
                    style={{ marginTop: 8 }}
                  />
                )}
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Monthly Usage"
                  value={currentUsage.monthly}
                  prefix={<EyeOutlined />}
                  suffix={
                    limits.monthly !== 'Unlimited' ? `/ ${limits.monthly}` : ''
                  }
                />
                {limits.monthly !== 'Unlimited' && (
                  <Progress
                    percent={Math.round(
                      (currentUsage.monthly / limits.monthly) * 100
                    )}
                    size="small"
                    style={{ marginTop: 8 }}
                  />
                )}
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Success Rate"
                  value={99.8}
                  precision={1}
                  suffix="%"
                  prefix={<CheckCircleOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Avg Response Time"
                  value={45}
                  suffix="ms"
                  prefix={<ClockCircleOutlined />}
                />
              </Card>
            </Col>
          </Row>

          {/* API Key Section */}
          <Card style={{ marginBottom: 24 }}>
            <Title level={4}>API Key</Title>
            <Space>
              <Text code copyable>
                {localStorage.getItem('apiKey')}
              </Text>
              <Tag color="blue">{user?.subscription?.toUpperCase()}</Tag>
            </Space>
            <div style={{ marginTop: 16 }}>
              <Space>
                <Button type="primary" href="/playground">
                  Test API
                </Button>
                <Button href="/docs">View Documentation</Button>
                <Button href="/pricing">Upgrade Plan</Button>
              </Space>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card title="Recent API Activity">
            <Table
              columns={columns}
              dataSource={mockUsageData}
              pagination={false}
              size="small"
            />
          </Card>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
