'use client';

import {
  Layout,
  Card,
  Form,
  Input,
  Button,
  Typography,
  message,
  Divider,
} from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AppHeader from '@/app/components/AppHeader';
import AppFooter from '@/app/components/AppFooter';
import { apiRequest } from '@/app/utils/apiRequest';
// import { email } from 'zod';
// import Password from 'antd/es/input/Password';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await apiRequest('/users/login', {
        method: 'POST',
        data: values,
      });
     

      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('apiKey', response.apiKey);
      localStorage.setItem('userData', JSON.stringify(response.user));

      message.success('Login successful!');
      router.push('/dashboard');
    } catch (error) {
      message.error('Login failed. Please try again.');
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
            <Title level={2}>Welcome Back</Title>
            <Text type="secondary">Sign in to your Holiday API account</Text>
          </div>

          <Form name="login" onFinish={onFinish} layout="vertical" size="large">
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please input your email!' },
                { type: 'email', message: 'Please enter a valid email!' },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: 'Please input your password!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter your password"
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <Divider />

          <div style={{ textAlign: 'center' }}>
            <Text>
              Don't have an account? <Link href="/auth/register">Sign up</Link>
            </Text>
            <br />
            <Link href="/auth/forgot-password">
              <Text type="secondary">Forgot your password?</Text>
            </Link>
          </div>
        </Card>
      </Content>
      <AppFooter />
    </Layout>
  );
}
