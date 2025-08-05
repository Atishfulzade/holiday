'use client';

import {
  Layout,
  Card,
  Row,
  Col,
  Statistic,
  Typography,
  DatePicker,
  Select,
  Table,
  Tag,
} from 'antd';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  ApiOutlined,
  EyeOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../../components/AppHeader';
import AppFooter from '../../components/AppFooter';

const { Content } = Layout;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

export default function AnalyticsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');

    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  // Mock analytics data
  const usageData = [
    { date: '2024-01-09', requests: 120, errors: 2 },
    { date: '2024-01-10', requests: 150, errors: 1 },
    { date: '2024-01-11', requests: 180, errors: 3 },
    { date: '2024-01-12', requests: 220, errors: 0 },
    { date: '2024-01-13', requests: 190, errors: 1 },
    { date: '2024-01-14', requests: 240, errors: 2 },
    { date: '2024-01-15', requests: 280, errors: 1 },
  ];

  const endpointData = [
    { endpoint: '/holidays', requests: 1250, percentage: 75 },
    { endpoint: '/countries', requests: 200, percentage: 12 },
    { endpoint: '/event-types', requests: 150, percentage: 9 },
    { endpoint: '/countries/{id}/regions', requests: 67, percentage: 4 },
  ];

  const countryData = [
    { name: 'US', value: 45, color: '#8884d8' },
    { name: 'GB', value: 25, color: '#82ca9d' },
    { name: 'CA', value: 15, color: '#ffc658' },
    { name: 'AU', value: 10, color: '#ff7300' },
    { name: 'Other', value: 5, color: '#00ff00' },
  ];

  const responseTimeData = [
    { time: '00:00', responseTime: 45 },
    { time: '04:00', responseTime: 42 },
    { time: '08:00', responseTime: 38 },
    { time: '12:00', responseTime: 52 },
    { time: '16:00', responseTime: 48 },
    { time: '20:00', responseTime: 44 },
  ];

  const errorLogColumns = [
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: 'Endpoint',
      dataIndex: 'endpoint',
      key: 'endpoint',
      render: (text) => <Text code>{text}</Text>,
    },
    {
      title: 'Error Code',
      dataIndex: 'errorCode',
      key: 'errorCode',
      render: (code) => <Tag color="red">{code}</Tag>,
    },
    {
      title: 'Message',
      dataIndex: 'message',
      key: 'message',
    },
  ];

  const errorLogs = [
    {
      key: '1',
      time: '2024-01-15 14:30:00',
      endpoint: '/holidays',
      errorCode: '400',
      message: 'Invalid country code',
    },
    {
      key: '2',
      time: '2024-01-15 12:15:00',
      endpoint: '/holidays',
      errorCode: '429',
      message: 'Rate limit exceeded',
    },
    {
      key: '3',
      time: '2024-01-15 09:45:00',
      endpoint: '/countries/XX/regions',
      errorCode: '404',
      message: 'Country not found',
    },
  ];

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div
            style={{
              marginBottom: 24,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <Title level={2}>Analytics Dashboard</Title>
              <Text type="secondary">
                Monitor your API usage and performance metrics.
              </Text>
            </div>
            <div>
              <Select
                value={timeRange}
                onChange={setTimeRange}
                style={{ width: 120, marginRight: 16 }}
              >
                <Option value="24h">Last 24h</Option>
                <Option value="7d">Last 7 days</Option>
                <Option value="30d">Last 30 days</Option>
                <Option value="90d">Last 90 days</Option>
              </Select>
              <RangePicker />
            </div>
          </div>

          {/* Key Metrics */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Requests"
                  value={15420}
                  prefix={<ApiOutlined />}
                  valueStyle={{ color: '#3f8600' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Success Rate"
                  value={99.2}
                  precision={1}
                  suffix="%"
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: '#3f8600' }}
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
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Error Rate"
                  value={0.8}
                  precision={1}
                  suffix="%"
                  prefix={<EyeOutlined />}
                  valueStyle={{ color: '#cf1322' }}
                />
              </Card>
            </Col>
          </Row>

          {/* Usage Trends */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} lg={16}>
              <Card title="API Usage Trends">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={usageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="requests"
                      stroke="#1890ff"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="errors"
                      stroke="#ff4d4f"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card title="Top Countries">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={countryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {countryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>

          {/* Endpoint Usage */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} lg={12}>
              <Card title="Endpoint Usage">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={endpointData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="endpoint" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="requests" fill="#1890ff" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="Response Time Trends">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="responseTime"
                      stroke="#52c41a"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>

          {/* Error Logs */}
          <Card title="Recent Errors">
            <Table
              columns={errorLogColumns}
              dataSource={errorLogs}
              pagination={{ pageSize: 5 }}
              size="small"
            />
          </Card>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
