'use client';

import {
  Layout,
  Card,
  Form,
  Switch,
  Select,
  Button,
  Typography,
  message,
  Row,
  Col,
  Divider,
  Alert,
} from 'antd';
import {
  BellOutlined,
  SecurityScanOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../../components/AppHeader';
import AppFooter from '../../components/AppFooter';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    usageAlerts: true,
    marketingEmails: false,
    securityAlerts: true,
    timezone: 'UTC',
    dateFormat: 'YYYY-MM-DD',
    twoFactorAuth: false,
  });

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');

    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSettings({ ...settings, ...values });
      message.success('Settings updated successfully!');
    } catch (error) {
      message.error('Failed to update settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const regenerateApiKey = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newApiKey = 'hapi_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('apiKey', newApiKey);

      message.success('API key regenerated successfully!');
    } catch (error) {
      message.error('Failed to regenerate API key. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ marginBottom: 24 }}>
            <Title level={2}>Settings</Title>
            <Text type="secondary">
              Customize your account preferences and security settings.
            </Text>
          </div>

          <Form
            name="settings"
            initialValues={settings}
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            {/* Notification Settings */}
            <Card
              title={
                <>
                  <BellOutlined /> Notification Settings
                </>
              }
              style={{ marginBottom: 24 }}
            >
              <Row gutter={24}>
                <Col span={12}>
                  <Form.Item
                    name="emailNotifications"
                    label="Email Notifications"
                    valuePropName="checked"
                  >
                    <Switch />
                  </Form.Item>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    Receive general email notifications
                  </Text>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="usageAlerts"
                    label="Usage Alerts"
                    valuePropName="checked"
                  >
                    <Switch />
                  </Form.Item>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    Get notified when approaching limits
                  </Text>
                </Col>
              </Row>
              <Row gutter={24} style={{ marginTop: 16 }}>
                <Col span={12}>
                  <Form.Item
                    name="securityAlerts"
                    label="Security Alerts"
                    valuePropName="checked"
                  >
                    <Switch />
                  </Form.Item>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    Notifications for security events
                  </Text>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="marketingEmails"
                    label="Marketing Emails"
                    valuePropName="checked"
                  >
                    <Switch />
                  </Form.Item>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    Product updates and promotions
                  </Text>
                </Col>
              </Row>
            </Card>

            {/* Localization Settings */}
            <Card
              title={
                <>
                  <GlobalOutlined /> Localization
                </>
              }
              style={{ marginBottom: 24 }}
            >
              <Row gutter={24}>
                <Col span={12}>
                  <Form.Item name="timezone" label="Timezone">
                    <Select>
                      <Option value="UTC">UTC</Option>
                      <Option value="America/New_York">Eastern Time</Option>
                      <Option value="America/Chicago">Central Time</Option>
                      <Option value="America/Denver">Mountain Time</Option>
                      <Option value="America/Los_Angeles">Pacific Time</Option>
                      <Option value="Europe/London">London</Option>
                      <Option value="Europe/Paris">Paris</Option>
                      <Option value="Asia/Tokyo">Tokyo</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="dateFormat" label="Date Format">
                    <Select>
                      <Option value="YYYY-MM-DD">YYYY-MM-DD</Option>
                      <Option value="MM/DD/YYYY">MM/DD/YYYY</Option>
                      <Option value="DD/MM/YYYY">DD/MM/YYYY</Option>
                      <Option value="DD-MM-YYYY">DD-MM-YYYY</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            {/* Security Settings */}
            <Card
              title={
                <>
                  <SecurityScanOutlined /> Security
                </>
              }
              style={{ marginBottom: 24 }}
            >
              <Form.Item
                name="twoFactorAuth"
                label="Two-Factor Authentication"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <Text
                type="secondary"
                style={{ fontSize: '12px', display: 'block', marginBottom: 16 }}
              >
                Add an extra layer of security to your account
              </Text>

              <Divider />

              <div>
                <Title level={5}>API Key Management</Title>
                <Text
                  type="secondary"
                  style={{ display: 'block', marginBottom: 16 }}
                >
                  Your current API key:{' '}
                  <Text code>{localStorage.getItem('apiKey')}</Text>
                </Text>
                <Alert
                  message="Warning"
                  description="Regenerating your API key will invalidate the current one. Update all your applications with the new key."
                  type="warning"
                  style={{ marginBottom: 16 }}
                />
                <Button danger onClick={regenerateApiKey} loading={loading}>
                  Regenerate API Key
                </Button>
              </div>
            </Card>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                size="large"
              >
                Save Settings
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
