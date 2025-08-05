'use client';

import {
  Layout,
  Button,
  Typography,
  Row,
  Col,
  Card,
  Space,
  Statistic,
} from 'antd';
import {
  ApiOutlined,
  GlobalOutlined,
  ThunderboltOutlined,
  
} from '@ant-design/icons';
import Link from 'next/link';
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

export default function HomePage() {
  return (
    <Layout>
      <AppHeader />
      <Content>
        {/* Hero Section */}
        <div className="hero-section" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
            <Title
              level={1}
              style={{ color: '#121212', fontSize: '3.5rem', marginBottom: 24 }}
            >
              Global Holiday API
            </Title>
            <Paragraph
              style={{
                color: 'gray',
                fontSize: '1.2rem',
                marginBottom: 32,
                maxWidth: 600,
                margin: '0 auto 32px',
              }}
            >
              Access comprehensive holiday data for 100+ countries. Perfect for
              HR systems, calendar apps, and business applications.
            </Paragraph>
            <Space size="large">
              <Link href="/playground">
                <Button type="primary" size="large" icon={<ApiOutlined />}>
                  Try API Now
                </Button>
              </Link>
              <Link href="/docs">
                <Button
                  size="large"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    borderColor: '#40A9FF',
                    color: '#40A9FF',
                  }}
                >
                  View Documentation
                </Button>
              </Link>
            </Space>
          </div>
        </div>

        {/* Stats Section */}
        <div style={{ padding: '80px 24px', background: '#f8f9fa' ,marginTop:'20px'}}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <Row gutter={[32, 32]} justify="center">
              <Col xs={12} sm={6}>
                <Statistic title="Countries Covered" value={100} suffix="+" />
              </Col>
              <Col xs={12} sm={6}>
                <Statistic title="API Calls/Month" value={10} suffix="M+" />
              </Col>
              <Col xs={12} sm={6}>
                <Statistic title="Uptime" value={99.9} suffix="%" />
              </Col>
              <Col xs={12} sm={6}>
                <Statistic title="Response Time" value={50} suffix="ms" />
              </Col>
            </Row>
          </div>
        </div>

        {/* Features Section */}
        <div style={{ padding: '80px 24px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <Title level={2} style={{ textAlign: 'center', marginBottom: 48 }}>
              Why Choose Our Holiday API?
            </Title>
            <Row gutter={[32, 32]}>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <GlobalOutlined className="feature-icon" />
                  <Title level={4}>Global Coverage</Title>
                  <Paragraph>
                    Comprehensive holiday data for 100+ countries with regional
                    variations and cultural events.
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <ThunderboltOutlined className="feature-icon" />
                  <Title level={4}>Lightning Fast</Title>
                  <Paragraph>
                    Sub-50ms response times with global CDN and intelligent
                    caching for optimal performance.
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  {/* <ShieldCheckOutlined className="feature-icon" /> */}
                  <Title level={4}>Reliable & Secure</Title>
                  <Paragraph>
                    99.9% uptime SLA with enterprise-grade security and multiple
                    authentication methods.
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <ApiOutlined className="feature-icon" />
                  <Title level={4}>Developer Friendly</Title>
                  <Paragraph>
                    RESTful API with comprehensive docs, SDKs, and interactive
                    playground for easy integration.
                  </Paragraph>
                </Card>
              </Col>
            </Row>
          </div>
        </div>

        {/* CTA Section */}
        <div
          style={{
            padding: '80px 24px',
            background: '#001529',
            color: 'white',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <Title level={2} style={{ color: 'white', marginBottom: 24 }}>
              Ready to Get Started?
            </Title>
            <Paragraph
              style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1.1rem',
                marginBottom: 32,
              }}
            >
              Join thousands of developers using our Holiday API to build better
              applications.
            </Paragraph>
            <Space size="large">
              <Link href="/auth/register">
                <Button type="primary" size="large">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/pricing">
                <Button
                  size="large"
                  style={{
                    background: 'transparent',
                    borderColor: 'white',
                    color: 'white',
                  }}
                >
                  View Pricing
                </Button>
              </Link>
            </Space>
          </div>
        </div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
