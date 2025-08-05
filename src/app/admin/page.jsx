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
  Select,
  Input,
} from 'antd';
import {
  UserOutlined,
  ApiOutlined,
  DollarOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [subscriptionFilter, setSubscriptionFilter] = useState('all');

  useEffect(() => {
    // Check admin access
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      router.push('/');
      return;
    }

    // Mock admin data
    const mockUsers = [
      {
        key: '1',
        id: 'user_123',
        email: 'john@example.com',
        subscription: 'business',
        requests: 45230,
        lastActive: '2024-01-15',
        status: 'active',
        joinDate: '2023-08-15',
      },
      {
        key: '2',
        id: 'user_124',
        email: 'sarah@startup.com',
        subscription: 'startup',
        requests: 12450,
        lastActive: '2024-01-14',
        status: 'active',
        joinDate: '2023-11-22',
      },
      {
        key: '3',
        id: 'user_125',
        email: 'dev@company.com',
        subscription: 'enterprise',
        requests: 156780,
        lastActive: '2024-01-15',
        status: 'active',
        joinDate: '2023-05-10',
      },
      {
        key: '4',
        id: 'user_126',
        email: 'test@demo.com',
        subscription: 'basic',
        requests: 890,
        lastActive: '2024-01-10',
        status: 'inactive',
        joinDate: '2024-01-01',
      },
    ];

    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    let filtered = users;

    if (searchText) {
      filtered = filtered.filter(
        (user) =>
          user.email.toLowerCase().includes(searchText.toLowerCase()) ||
          user.id.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (subscriptionFilter !== 'all') {
      filtered = filtered.filter(
        (user) => user.subscription === subscriptionFilter
      );
    }

    setFilteredUsers(filtered);
  }, [users, searchText, subscriptionFilter]);

  const handleStatusChange = (userId, newStatus) => {
    const updatedUsers = users.map((user) =>
      user.id === userId ? { ...user, status: newStatus } : user
    );
    setUsers(updatedUsers);
  };

  const handleSubscriptionChange = (userId, newSubscription) => {
    const updatedUsers = users.map((user) =>
      user.id === userId ? { ...user, subscription: newSubscription } : user
    );
    setUsers(updatedUsers);
  };

  const columns = [
    {
      title: 'User ID',
      dataIndex: 'id',
      key: 'id',
      render: (text) => <Text code>{text}</Text>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Subscription',
      dataIndex: 'subscription',
      key: 'subscription',
      render: (subscription, record) => (
        <Select
          value={subscription}
          style={{ width: 120 }}
          onChange={(value) => handleSubscriptionChange(record.id, value)}
        >
          <Option value="basic">Basic</Option>
          <Option value="startup">Startup</Option>
          <Option value="business">Business</Option>
          <Option value="enterprise">Enterprise</Option>
        </Select>
      ),
    },
    {
      title: 'Requests',
      dataIndex: 'requests',
      key: 'requests',
      sorter: (a, b) => a.requests - b.requests,
      render: (requests) => requests.toLocaleString(),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => (
        <Select
          value={status}
          style={{ width: 100 }}
          onChange={(value) => handleStatusChange(record.id, value)}
        >
          <Option value="active">
            <Tag color="green">Active</Tag>
          </Option>
          <Option value="inactive">
            <Tag color="red">Inactive</Tag>
          </Option>
        </Select>
      ),
    },
    {
      title: 'Last Active',
      dataIndex: 'lastActive',
      key: 'lastActive',
    },
    {
      title: 'Join Date',
      dataIndex: 'joinDate',
      key: 'joinDate',
    },
  ];

  const mockStats = {
    totalUsers: 1247,
    activeUsers: 1156,
    totalRequests: 2456789,
    revenue: 15420,
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ marginBottom: 24 }}>
            <Title level={2}>Admin Dashboard</Title>
            <Text type="secondary">
              Manage users, monitor API usage, and view system statistics.
            </Text>
          </div>

          {/* Stats Cards */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Users"
                  value={mockStats.totalUsers}
                  prefix={<UserOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Active Users"
                  value={mockStats.activeUsers}
                  prefix={<UserOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total API Requests"
                  value={mockStats.totalRequests}
                  prefix={<ApiOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Monthly Revenue"
                  value={mockStats.revenue}
                  prefix={<DollarOutlined />}
                  suffix="USD"
                />
              </Card>
            </Col>
          </Row>

          {/* User Management */}
          <Card title="User Management">
            <div style={{ marginBottom: 16 }}>
              <Space>
                <Input
                  placeholder="Search users..."
                  prefix={<SearchOutlined />}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ width: 300 }}
                />
                <Select
                  value={subscriptionFilter}
                  onChange={setSubscriptionFilter}
                  style={{ width: 150 }}
                >
                  <Option value="all">All Plans</Option>
                  <Option value="basic">Basic</Option>
                  <Option value="startup">Startup</Option>
                  <Option value="business">Business</Option>
                  <Option value="enterprise">Enterprise</Option>
                </Select>
              </Space>
            </div>

            <Table
              columns={columns}
              dataSource={filteredUsers}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} users`,
              }}
            />
          </Card>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
