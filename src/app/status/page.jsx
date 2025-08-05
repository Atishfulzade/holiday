'use client';

import {
  Layout,
  Card,
  Row,
  Col,
  Tag,
  Typography,
  Timeline,
  Progress,
  Alert,
} from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function StatusPage() {
  const services = [
    {
      name: 'API Gateway',
      status: 'operational',
      uptime: 99.98,
      responseTime: 45,
    },
    {
      name: 'Database',
      status: 'operational',
      uptime: 99.95,
      responseTime: 12,
    },
    {
      name: 'Cache Layer',
      status: 'operational',
      uptime: 99.99,
      responseTime: 8,
    },
    {
      name: 'Data Sync Service',
      status: 'maintenance',
      uptime: 99.9,
      responseTime: 0,
    },
  ];

  const incidents = [
    {
      date: '2024-01-15',
      title: 'Scheduled Maintenance - Data Sync Service',
      description:
        'Performing routine maintenance on data sync service. API remains fully operational.',
      status: 'maintenance',
      duration: '2 hours',
    },
    {
      date: '2024-01-12',
      title: 'Brief API Latency Increase',
      description:
        'Resolved - Some users experienced increased response times for 15 minutes.',
      status: 'resolved',
      duration: '15 minutes',
    },
    {
      date: '2024-01-08',
      title: 'Database Connection Issues',
      description:
        'Resolved - Database connectivity issues affecting holiday data retrieval.',
      status: 'resolved',
      duration: '45 minutes',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational':
        return 'green';
      case 'maintenance':
        return 'orange';
      case 'issue':
        return 'red';
      default:
        return 'gray';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational':
        return <CheckCircleOutlined />;
      case 'maintenance':
        return <ClockCircleOutlined />;
      case 'issue':
        return <ExclamationCircleOutlined />;
      default:
        return <ClockCircleOutlined />;
    }
  };

  return (
    <Layout>
      <AppHeader />
      <Content
        style={{ padding: '24px', minHeight: 'calc(100vh - 64px - 200px)' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 32, textAlign: 'center' }}>
            <Title level={1}>System Status</Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>
              Real-time status of Holiday API services and infrastructure
            </Text>
          </div>

          {/* Overall Status */}
          <Alert
            message="All Systems Operational"
            description="All services are running normally. Data sync service is currently under scheduled maintenance."
            type="success"
            showIcon
            style={{ marginBottom: 32 }}
          />

          {/* Service Status */}
          <Card title="Service Status" style={{ marginBottom: 32 }}>
            <Row gutter={[16, 16]}>
              {services.map((service, index) => (
                <Col xs={24} sm={12} lg={6} key={index}>
                  <Card size="small">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: 12,
                      }}
                    >
                      <Tag
                        color={getStatusColor(service.status)}
                        icon={getStatusIcon(service.status)}
                        style={{ marginRight: 8 }}
                      >
                        {service.status.toUpperCase()}
                      </Tag>
                    </div>
                    <Title level={5} style={{ marginBottom: 8 }}>
                      {service.name}
                    </Title>
                    <div style={{ marginBottom: 8 }}>
                      <Text type="secondary">Uptime: </Text>
                      <Text strong>{service.uptime}%</Text>
                    </div>
                    <Progress
                      percent={service.uptime}
                      size="small"
                      strokeColor={
                        service.uptime > 99.9
                          ? '#52c41a'
                          : service.uptime > 99
                          ? '#faad14'
                          : '#ff4d4f'
                      }
                      showInfo={false}
                      style={{ marginBottom: 8 }}
                    />
                    {service.responseTime > 0 && (
                      <div>
                        <Text type="secondary">Response: </Text>
                        <Text strong>{service.responseTime}ms</Text>
                      </div>
                    )}
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>

          {/* Performance Metrics */}
          <Row gutter={16} style={{ marginBottom: 32 }}>
            <Col xs={24} lg={12}>
              <Card title="Response Time (Last 24h)">
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <Title
                    level={2}
                    style={{ color: '#1890ff', marginBottom: 8 }}
                  >
                    45ms
                  </Title>
                  <Text type="secondary">Average Response Time</Text>
                </div>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="Uptime (Last 30 days)">
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <Title
                    level={2}
                    style={{ color: '#52c41a', marginBottom: 8 }}
                  >
                    99.96%
                  </Title>
                  <Text type="secondary">System Availability</Text>
                </div>
              </Card>
            </Col>
          </Row>

          {/* Incident History */}
          <Card title="Recent Incidents">
            <Timeline>
              {incidents.map((incident, index) => (
                <Timeline.Item
                  key={index}
                  color={incident.status === 'resolved' ? 'green' : 'orange'}
                  dot={getStatusIcon(incident.status)}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: 4,
                      }}
                    >
                      <Text strong>{incident.title}</Text>
                      <Tag
                        color={
                          incident.status === 'resolved' ? 'green' : 'orange'
                        }
                        style={{ marginLeft: 8 }}
                      >
                        {incident.status.toUpperCase()}
                      </Tag>
                    </div>
                    <Text
                      type="secondary"
                      style={{ display: 'block', marginBottom: 4 }}
                    >
                      {incident.date} • Duration: {incident.duration}
                    </Text>
                    <Text>{incident.description}</Text>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>

          {/* Subscribe to Updates */}
          <Card
            style={{
              marginTop: 32,
              textAlign: 'center',
              background: '#f8f9fa',
            }}
          >
            <Title level={4}>Stay Updated</Title>
            <Text style={{ display: 'block', marginBottom: 16 }}>
              Subscribe to status updates and get notified about incidents and
              maintenance.
            </Text>
            <Text type="secondary">
              Email notifications: <Text strong>status@holidayapi.com</Text>
            </Text>
          </Card>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
