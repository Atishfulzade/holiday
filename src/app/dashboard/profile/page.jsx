'use client';

import {
  Layout,
  Card,
  Form,
  Input,
  Button,
  Typography,
  message,
  Row,
  Col,
  Avatar,
  Upload,
} from 'antd';
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../../components/AppHeader';
import AppFooter from '../../components/AppFooter';
import { apiRequest } from '@/app/utils/apiRequest';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');

    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    form.setFieldsValue(parsedUser);
  }, [router, form]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
     await apiRequest('/users/profile', {
       method: 'PATCH',
       token: localStorage.getItem('accessToken'),
     });
      const updatedUser = { ...user, ...values };
      localStorage.setItem('userData', JSON.stringify(updatedUser));
      setUser(updatedUser);

      message.success('Profile updated successfully!');
    } catch (error) {
      message.error('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onPasswordChange = async (values) => {
    setLoading(true);
    console.log(values)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success('Password updated successfully!');
    } catch (error) {
      message.error('Failed to update password. Please try again.');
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
            <Title level={2}>Profile Settings</Title>
            <Text type="secondary">
              Manage your account information and preferences.
            </Text>
          </div>

          <Row gutter={24}>
            <Col span={24}>
              {/* Profile Information */}
              <Card title="Profile Information" style={{ marginBottom: 24 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: 24,
                  }}
                >
                  <Avatar
                    size={64}
                    icon={<UserOutlined />}
                    style={{ marginRight: 16 }}
                  />
                  <div>
                    <Upload showUploadList={false}>
                      <Button icon={<UploadOutlined />}>Change Avatar</Button>
                    </Upload>
                    <div
                      style={{ marginTop: 8, color: '#666', fontSize: '12px' }}
                    >
                      JPG, PNG or GIF. Max size 2MB.
                    </div>
                  </div>
                </div>

                <Form
                  form={form}
                  name="profile"
                  onFinish={onFinish}
                  layout="vertical"
                  size="large"
                >
                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item name="firstName" label="First Name">
                        <Input placeholder="Enter your first name" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item name="lastName" label="Last Name">
                        <Input placeholder="Enter your last name" />
                      </Form.Item>
                    </Col>
                  </Row>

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

                  <Form.Item name="company" label="Company">
                    <Input placeholder="Enter your company name" />
                  </Form.Item>

                  <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading}>
                      Update Profile
                    </Button>
                  </Form.Item>
                </Form>
              </Card>

              {/* Change Password */}
              <Card title="Change Password">
                <Form
                  name="password"
                  onFinish={onPasswordChange}
                  layout="vertical"
                  size="large"
                >
                  <Form.Item
                    name="currentPassword"
                    label="Current Password"
                    rules={[
                      {
                        required: true,
                        message: 'Please input your current password!',
                      },
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined />}
                      placeholder="Enter current password"
                    />
                  </Form.Item>

                  <Form.Item
                    name="newPassword"
                    label="New Password"
                    rules={[
                      {
                        required: true,
                        message: 'Please input your new password!',
                      },
                      {
                        min: 8,
                        message: 'Password must be at least 8 characters!',
                      },
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined />}
                      placeholder="Enter new password"
                    />
                  </Form.Item>

                  <Form.Item
                    name="confirmPassword"
                    label="Confirm New Password"
                    dependencies={['newPassword']}
                    rules={[
                      {
                        required: true,
                        message: 'Please confirm your new password!',
                      },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (
                            !value ||
                            getFieldValue('newPassword') === value
                          ) {
                            return Promise.resolve();
                          }
                          return Promise.reject(
                            new Error('Passwords do not match!')
                          );
                        },
                      }),
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined />}
                      placeholder="Confirm new password"
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading}>
                      Update Password
                    </Button>
                  </Form.Item>
                </Form>
              </Card>
            </Col>
          </Row>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
