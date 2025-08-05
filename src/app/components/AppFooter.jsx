'use client';

import { Layout, Row, Col, Typography, Space } from 'antd';
import {
  GithubOutlined,
  TwitterOutlined,
  LinkedinOutlined,
} from '@ant-design/icons';
import Link from 'next/link';

const { Footer } = Layout;
const { Title, Text } = Typography;

export default function AppFooter() {
  return (
    <Footer
      style={{
        background: '#001529',
        color: 'white',
        padding: '48px 24px 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Row gutter={[32, 32]}>
          <Col xs={24} sm={12} md={6}>
            <Title level={4} style={{ color: 'white', marginBottom: 16 }}>
              Holiday API
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
              The most comprehensive global holiday data API for developers and
              businesses worldwide.
            </Text>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: 'white', marginBottom: 16 }}>
              Product
            </Title>
            <Space direction="vertical">
              <Link href="/docs" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Documentation
              </Link>
              <Link
                href="/playground"
                style={{ color: 'rgba(255,255,255,0.8)' }}
              >
                API Playground
              </Link>
              <Link href="/pricing" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Pricing
              </Link>
              <Link href="/status" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Status
              </Link>
            </Space>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: 'white', marginBottom: 16 }}>
              Company
            </Title>
            <Space direction="vertical">
              <Link href="/about" style={{ color: 'rgba(255,255,255,0.8)' }}>
                About
              </Link>
              <Link href="/blog" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Blog
              </Link>
              <Link href="/careers" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Careers
              </Link>
              <Link href="/contact" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Contact
              </Link>
            </Space>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: 'white', marginBottom: 16 }}>
              Legal
            </Title>
            <Space direction="vertical">
              <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Privacy Policy
              </Link>
              <Link href="/terms" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Terms of Service
              </Link>
              <Link href="/security" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Security
              </Link>
            </Space>
          </Col>
        </Row>

        <div
          style={{
            borderTop: '1px solid #303030',
            marginTop: 32,
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Text style={{ color: 'rgba(255,255,255,0.6)' }}>
            © 2024 Holiday API. All rights reserved.
          </Text>
          <Space>
            <GithubOutlined
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: 20 }}
            />
            <TwitterOutlined
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: 20 }}
            />
            <LinkedinOutlined
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: 20 }}
            />
          </Space>
        </div>
      </div>
    </Footer>
  );
}
