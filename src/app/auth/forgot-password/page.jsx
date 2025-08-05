'use client';

import {
  Layout,
  Card,
  Form,
  Input,
  Button,
  Typography,
  message,
  Alert,
} from 'antd';
import { MailOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useState } from 'react';
import AppHeader from '../../components/AppHeader';
import AppFooter from '../../components/AppFooter';
import { apiRequest } from '@/app/utils/apiRequest';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await apiRequest('/users/forgot-password', {
        method: 'POST',
        data: values,
      });

      setEmailSent(true);
      message.success('Password reset email sent!');
    } catch (error) {
      message.error('Failed to send reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{
          padding: '80px 24px',
          minHeight: 'calc(100vh - 64px - 200px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Card style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Title level={2}>Reset Password</Title>
            <Text type="secondary">
              {emailSent
                ? 'Check your email for reset instructions'
                : 'Enter your email to receive reset instructions'}
            </Text>
          </div>

          {emailSent ? (
            <div>
              <Alert
                message="Email Sent"
                description="We've sent a password reset link to your email address. Please check your inbox and follow the instructions."
                type="success"
                showIcon
                style={{ marginBottom: 24 }}
              />
              <div style={{ textAlign: 'center' }}>
                <Link href="/auth/login">
                  <Button type="primary">Back to Login</Button>
                </Link>
              </div>
            </div>
          ) : (
            <Form
              name="forgot-password"
              onFinish={onFinish}
              layout="vertical"
              size="large"
            >
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Please input your email!' },
                  { type: 'email', message: 'Please enter a valid email!' },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="Enter your email"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                >
                  Send Reset Link
                </Button>
              </Form.Item>

              <div style={{ textAlign: 'center' }}>
                <Text>
                  Remember your password?{' '}
                  <Link href="/auth/login">Sign in</Link>
                </Text>
              </div>
            </Form>
          )}
        </Card>
      </Content>
      <AppFooter />
    </Layout>
  );
}
