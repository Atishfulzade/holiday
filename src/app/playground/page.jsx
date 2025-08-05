'use client';

import {
  Layout,
  Card,
  Form,
  Input,
  Button,
  Select,
  Typography,
  Row,
  Col,
  message,
  Tabs,
  Space,
  Tag,
} from 'antd';
import {
  PlayCircleOutlined,
  CopyOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export default function PlaygroundPage() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const key = localStorage.getItem('apiKey');
    if (key) {
      setApiKey(key);
    }
  }, []);

  const mockApiResponse = {
    holidays: [
      {
        id: 'us-new-year-2024',
        name: "New Year's Day",
        date: '2024-01-01',
        country: 'US',
        type: 'public_holiday',
        description: 'The first day of the Gregorian calendar year',
        isPublic: true,
        regions: ['all'],
      },
      {
        id: 'us-independence-2024',
        name: 'Independence Day',
        date: '2024-07-04',
        country: 'US',
        type: 'public_holiday',
        description: 'Commemorates the Declaration of Independence',
        isPublic: true,
        regions: ['all'],
      },
      {
        id: 'us-christmas-2024',
        name: 'Christmas Day',
        date: '2024-12-25',
        country: 'US',
        type: 'public_holiday',
        description: 'Christian holiday celebrating the birth of Jesus Christ',
        isPublic: true,
        regions: ['all'],
      },
    ],
    pagination: {
      total: 12,
      page: 1,
      limit: 10,
      pages: 2,
    },
    meta: {
      country: 'US',
      year: 2024,
      responseTime: '45ms',
    },
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setResponse(mockApiResponse);
      message.success('API request successful!');
    } catch (error) {
      message.error('API request failed');
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(JSON.stringify(response, null, 2));
    message.success('Response copied to clipboard!');
  };

  const downloadResponse = () => {
    const blob = new Blob([JSON.stringify(response, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'holiday-api-response.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabItems = [
    {
      key: 'holidays',
      label: 'Get Holidays',
      children: (
        <Form
          name="holidays"
          onFinish={onFinish}
          layout="vertical"
          initialValues={{
            country: 'US',
            year: '2024',
            limit: '10',
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="country"
                label="Country Code"
                rules={[
                  { required: true, message: 'Please select a country!' },
                ]}
              >
                <Select placeholder="Select country">
                  <Option value="US">United States</Option>
                  <Option value="GB">United Kingdom</Option>
                  <Option value="CA">Canada</Option>
                  <Option value="AU">Australia</Option>
                  <Option value="IN">India</Option>
                  <Option value="DE">Germany</Option>
                  <Option value="FR">France</Option>
                  <Option value="JP">Japan</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="year"
                label="Year"
                rules={[{ required: true, message: 'Please enter a year!' }]}
              >
                <Input placeholder="2024" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="region" label="Region (Optional)">
                <Input placeholder="e.g., CA, NY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="limit" label="Limit">
                <Select>
                  <Option value="5">5</Option>
                  <Option value="10">10</Option>
                  <Option value="20">20</Option>
                  <Option value="50">50</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="type" label="Holiday Type">
            <Select mode="multiple" placeholder="Select holiday types">
              <Option value="public_holiday">Public Holiday</Option>
              <Option value="religious_festival">Religious Festival</Option>
              <Option value="cultural_event">Cultural Event</Option>
              <Option value="observance">Observance</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<PlayCircleOutlined />}
            >
              Execute Request
            </Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'countries',
      label: 'Get Countries',
      children: (
        <div>
          <Text>Get list of all supported countries</Text>
          <br />
          <br />
          <Button
            type="primary"
            onClick={() => onFinish({})}
            loading={loading}
            icon={<PlayCircleOutlined />}
          >
            Get Countries
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 24 }}>
            <Title level={2}>API Playground</Title>
            <Text type="secondary">
              Test our Holiday API endpoints with real-time responses
            </Text>
          </div>

          {!apiKey && (
            <Card
              style={{
                marginBottom: 24,
                background: '#fff7e6',
                border: '1px solid #ffd591',
              }}
            >
              <Text>
                <strong>Note:</strong> You need an API key to make requests.
                <a href="/auth/login" style={{ marginLeft: 8 }}>
                  Login
                </a>{' '}
                or
                <a href="/auth/register" style={{ marginLeft: 8 }}>
                  Register
                </a>{' '}
                to get your API key.
              </Text>
            </Card>
          )}

          <Row gutter={24}>
            <Col xs={24} lg={12}>
              <Card title="Request" style={{ height: 'fit-content' }}>
                {apiKey && (
                  <div style={{ marginBottom: 16 }}>
                    <Text strong>API Key: </Text>
                    <Tag color="blue">{apiKey}</Tag>
                  </div>
                )}

                <Tabs items={tabItems} />
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                title="Response"
                extra={
                  response && (
                    <Space>
                      <Button
                        icon={<CopyOutlined />}
                        onClick={copyResponse}
                        size="small"
                      >
                        Copy
                      </Button>
                      <Button
                        icon={<DownloadOutlined />}
                        onClick={downloadResponse}
                        size="small"
                      >
                        Download
                      </Button>
                    </Space>
                  )
                }
              >
                {response ? (
                  <div className="api-response">
                    <pre
                      style={{
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        fontSize: '12px',
                        maxHeight: '500px',
                        overflow: 'auto',
                      }}
                    >
                      {JSON.stringify(response, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '60px 20px',
                      color: '#999',
                    }}
                  >
                    <PlayCircleOutlined
                      style={{ fontSize: 48, marginBottom: 16 }}
                    />
                    <br />
                    Execute a request to see the response
                  </div>
                )}
              </Card>
            </Col>
          </Row>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
