'use client';

import {
  Layout,
  Typography,
  Anchor,
  Card,
  Tabs,
  Alert,
  Tag,
  Button,
} from 'antd';
import { CopyOutlined } from '@ant-design/icons';
import { useState } from 'react';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';

const { Content, Sider } = Layout;
const { Title, Text, Paragraph } = Typography;
const { Link } = Anchor;

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
  };

  const codeExamples = {
    curl: `curl -X GET "https://api.holidayapi.com/v1/holidays?country=US&year=2024" \\
  -H "x-api-key: YOUR_API_KEY"`,

    javascript: `const response = await fetch('https://api.holidayapi.com/v1/holidays?country=US&year=2024', {
  headers: {
    'x-api-key': 'YOUR_API_KEY'
  }
});
const data = await response.json();
console.log(data);`,

    python: `import requests

headers = {'x-api-key': 'YOUR_API_KEY'}
response = requests.get(
    'https://api.holidayapi.com/v1/holidays',
    params={'country': 'US', 'year': '2024'},
    headers=headers
)
data = response.json()
print(data)`,

    php: `<?php
$headers = ['x-api-key: YOUR_API_KEY'];
$url = 'https://api.holidayapi.com/v1/holidays?country=US&year=2024';

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
$data = json_decode($response, true);
curl_close($ch);

print_r($data);
?>`,
  };

  const tabItems = [
    {
      key: 'overview',
      label: 'Overview',
      children: (
        <div>
          <Title level={2}>Holiday API Documentation</Title>
          <Paragraph>
            Welcome to the Holiday API documentation. Our API provides
            comprehensive holiday data for over 100 countries worldwide,
            including public holidays, religious festivals, cultural events, and
            observances.
          </Paragraph>

          <Alert
            message="Base URL"
            description="https://api.holidayapi.com/v1"
            type="info"
            style={{ marginBottom: 24 }}
          />

          <Title level={3}>Authentication</Title>
          <Paragraph>
            All API requests require authentication using an API key. Include
            your API key in the request header:
          </Paragraph>

          <Card style={{ marginBottom: 24 }}>
            <pre style={{ margin: 0 }}>
              <code>x-api-key: YOUR_API_KEY</code>
            </pre>
          </Card>

          <Title level={3}>Rate Limits</Title>
          <Paragraph>Rate limits vary by subscription plan:</Paragraph>
          <ul>
            <li>
              <strong>Developer:</strong> 10 requests/minute
            </li>
            <li>
              <strong>Startup:</strong> 100 requests/minute
            </li>
            <li>
              <strong>Business:</strong> 1,000 requests/minute
            </li>
            <li>
              <strong>Enterprise:</strong> Custom limits
            </li>
          </ul>

          <Title level={3}>Response Format</Title>
          <Paragraph>
            All responses are returned in JSON format with the following
            structure:
          </Paragraph>

          <Card>
            <pre style={{ margin: 0, fontSize: '12px' }}>
              {`{
  "holidays": [...],
  "pagination": {
    "total": 12,
    "page": 1,
    "limit": 10,
    "pages": 2
  },
  "meta": {
    "country": "US",
    "year": 2024,
    "responseTime": "45ms"
  }
}`}
            </pre>
          </Card>
        </div>
      ),
    },
    {
      key: 'endpoints',
      label: 'Endpoints',
      children: (
        <div>
          <Title level={2}>API Endpoints</Title>

          <Card style={{ marginBottom: 24 }}>
            <Title level={4}>
              <Tag color="green">GET</Tag> /holidays
            </Title>
            <Paragraph>Get holidays with flexible filtering options.</Paragraph>

            <Title level={5}>Query Parameters</Title>
            <ul>
              <li>
                <code>country</code> (required) - ISO 3166-1 alpha-2 country
                code
              </li>
              <li>
                <code>year</code> (optional) - Year (default: current year)
              </li>
              <li>
                <code>region</code> (optional) - Region/state code
              </li>
              <li>
                <code>type</code> (optional) - Holiday type filter
              </li>
              <li>
                <code>limit</code> (optional) - Number of results (default: 10,
                max: 100)
              </li>
              <li>
                <code>offset</code> (optional) - Pagination offset
              </li>
            </ul>

            <Title level={5}>Example Response</Title>
            <Card>
              <pre style={{ fontSize: '12px', margin: 0 }}>
                {`{
  "holidays": [
    {
      "id": "us-new-year-2024",
      "name": "New Year's Day",
      "date": "2024-01-01",
      "country": "US",
      "type": "public_holiday",
      "description": "The first day of the Gregorian calendar year",
      "isPublic": true,
      "regions": ["all"]
    }
  ],
  "pagination": {
    "total": 12,
    "page": 1,
    "limit": 10,
    "pages": 2
  }
}`}
              </pre>
            </Card>
          </Card>

          <Card style={{ marginBottom: 24 }}>
            <Title level={4}>
              <Tag color="green">GET</Tag> /holidays/{'{id}'}
            </Title>
            <Paragraph>Get a specific holiday by ID.</Paragraph>
          </Card>

          <Card style={{ marginBottom: 24 }}>
            <Title level={4}>
              <Tag color="green">GET</Tag> /countries
            </Title>
            <Paragraph>Get list of all supported countries.</Paragraph>
          </Card>

          <Card style={{ marginBottom: 24 }}>
            <Title level={4}>
              <Tag color="green">GET</Tag> /countries/{'{code}'}/regions
            </Title>
            <Paragraph>Get regions/states for a specific country.</Paragraph>
          </Card>

          <Card>
            <Title level={4}>
              <Tag color="green">GET</Tag> /event-types
            </Title>
            <Paragraph>Get list of all available event types.</Paragraph>
          </Card>
        </div>
      ),
    },
    {
      key: 'examples',
      label: 'Code Examples',
      children: (
        <div>
          <Title level={2}>Code Examples</Title>

          <Tabs
            items={[
              {
                key: 'curl',
                label: 'cURL',
                children: (
                  <Card
                    title="cURL Example"
                    extra={
                      <Button
                        icon={<CopyOutlined />}
                        onClick={() => copyCode(codeExamples.curl)}
                        size="small"
                      >
                        Copy
                      </Button>
                    }
                  >
                    <pre style={{ fontSize: '12px', margin: 0 }}>
                      <code>{codeExamples.curl}</code>
                    </pre>
                  </Card>
                ),
              },
              {
                key: 'javascript',
                label: 'JavaScript',
                children: (
                  <Card
                    title="JavaScript Example"
                    extra={
                      <Button
                        icon={<CopyOutlined />}
                        onClick={() => copyCode(codeExamples.javascript)}
                        size="small"
                      >
                        Copy
                      </Button>
                    }
                  >
                    <pre style={{ fontSize: '12px', margin: 0 }}>
                      <code>{codeExamples.javascript}</code>
                    </pre>
                  </Card>
                ),
              },
              {
                key: 'python',
                label: 'Python',
                children: (
                  <Card
                    title="Python Example"
                    extra={
                      <Button
                        icon={<CopyOutlined />}
                        onClick={() => copyCode(codeExamples.python)}
                        size="small"
                      >
                        Copy
                      </Button>
                    }
                  >
                    <pre style={{ fontSize: '12px', margin: 0 }}>
                      <code>{codeExamples.python}</code>
                    </pre>
                  </Card>
                ),
              },
              {
                key: 'php',
                label: 'PHP',
                children: (
                  <Card
                    title="PHP Example"
                    extra={
                      <Button
                        icon={<CopyOutlined />}
                        onClick={() => copyCode(codeExamples.php)}
                        size="small"
                      >
                        Copy
                      </Button>
                    }
                  >
                    <pre style={{ fontSize: '12px', margin: 0 }}>
                      <code>{codeExamples.php}</code>
                    </pre>
                  </Card>
                ),
              },
            ]}
          />
        </div>
      ),
    },
    {
      key: 'errors',
      label: 'Error Handling',
      children: (
        <div>
          <Title level={2}>Error Handling</Title>

          <Paragraph>
            The API uses conventional HTTP response codes to indicate success or
            failure. Error responses include a JSON object with error details.
          </Paragraph>

          <Title level={3}>HTTP Status Codes</Title>
          <ul>
            <li>
              <code>200</code> - Success
            </li>
            <li>
              <code>400</code> - Bad Request
            </li>
            <li>
              <code>401</code> - Unauthorized
            </li>
            <li>
              <code>403</code> - Forbidden
            </li>
            <li>
              <code>404</code> - Not Found
            </li>
            <li>
              <code>429</code> - Too Many Requests
            </li>
            <li>
              <code>500</code> - Internal Server Error
            </li>
          </ul>

          <Title level={3}>Error Response Format</Title>
          <Card>
            <pre style={{ fontSize: '12px', margin: 0 }}>
              {`{
  "error": {
    "code": "INVALID_COUNTRY",
    "message": "Invalid country code provided",
    "details": "Country code must be a valid ISO 3166-1 alpha-2 code"
  },
  "timestamp": "2024-01-15T10:30:00Z",
  "path": "/v1/holidays"
}`}
            </pre>
          </Card>

          <Title level={3}>Common Error Codes</Title>
          <ul>
            <li>
              <code>INVALID_API_KEY</code> - API key is missing or invalid
            </li>
            <li>
              <code>RATE_LIMIT_EXCEEDED</code> - Too many requests
            </li>
            <li>
              <code>INVALID_COUNTRY</code> - Invalid country code
            </li>
            <li>
              <code>INVALID_DATE_RANGE</code> - Invalid date parameters
            </li>
            <li>
              <code>SUBSCRIPTION_REQUIRED</code> - Feature requires paid
              subscription
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const anchorItems = [
    {
      key: 'overview',
      href: '#overview',
      title: 'Overview',
    },
    {
      key: 'authentication',
      href: '#authentication',
      title: 'Authentication',
    },
    {
      key: 'endpoints',
      href: '#endpoints',
      title: 'Endpoints',
    },
    {
      key: 'examples',
      href: '#examples',
      title: 'Code Examples',
    },
    {
      key: 'errors',
      href: '#errors',
      title: 'Error Handling',
    },
  ];

  return (
    <Layout>
      <AppHeader />
      <Layout style={{ minHeight: 'calc(100vh - 64px - 200px)' }}>
        <Sider
          width={250}
          style={{
            background: '#fff',
            padding: '24px 0',
            borderRight: '1px solid #f0f0f0',
          }}
        >
          <Anchor items={anchorItems} offsetTop={80} />
        </Sider>

        <Content style={{ padding: '24px 48px' }}>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            size="large"
          />
        </Content>
      </Layout>
      <AppFooter />
    </Layout>
  );
}
