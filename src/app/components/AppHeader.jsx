'use client';

import {
  Layout,
  Menu,
  Button,
  Switch,
  Space,
  Dropdown,
  Avatar,
  Drawer,
} from 'antd';
import {
  UserOutlined,
  MoonOutlined,
  SunOutlined,
  LogoutOutlined,
  SettingOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from '../ClientLayout';

const { Header } = Layout;

export default function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { isDarkMode, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('apiKey');
    setUser(null);
    setMobileMenuOpen(false);
    router.push('/');
  };

  const userMenu = {
    items: [
      {
        key: 'profile',
        icon: <UserOutlined />,
        label: 'Profile',
        onClick: () => {
          setMobileMenuOpen(false);
          router.push('/dashboard/profile');
        },
      },
      {
        key: 'settings',
        icon: <SettingOutlined />,
        label: 'Settings',
        onClick: () => {
          setMobileMenuOpen(false);
          router.push('/dashboard/settings');
        },
      },
      {
        type: 'divider',
      },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: 'Logout',
        onClick: handleLogout,
      },
    ],
  };

  const menuItems = [
    {
      key: '/',
      label: <Link href="/">Home</Link>,
    },
    {
      key: '/docs',
      label: <Link href="/docs">Documentation</Link>,
    },
    {
      key: '/playground',
      label: <Link href="/playground">Playground</Link>,
    },
    {
      key: '/pricing',
      label: <Link href="/pricing">Pricing</Link>,
    },
  ];

  const handleMenuClick = (path) => {
    setMobileMenuOpen(false);
    router.push(path);
  };

  return (
    <>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          background: isDarkMode ? '#001529' : '#fff',
          borderBottom: `1px solid ${isDarkMode ? '#303030' : '#f0f0f0'}`,
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
                fontWeight: 'bold',
                color: '#1890ff',
                display: 'flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
              }}
            >
              🎉 Holiday API
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flex: 1,
            justifyContent: 'space-between',
            marginLeft: '32px',
          }}
          className="desktop-nav"
        >
          <Menu
            mode="horizontal"
            selectedKeys={[pathname]}
            items={menuItems}
            style={{
              border: 'none',
              background: 'transparent',
              flex: 1,
              justifyContent: 'center',
              maxWidth: '400px',
            }}
          />

          <Space size="middle">
            <Switch
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
              checked={isDarkMode}
              onChange={toggleTheme}
              size="small"
            />

            {user ? (
              <Dropdown menu={userMenu} placement="bottomRight">
                <Button
                  type="text"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px 8px',
                    height: 'auto',
                  }}
                >
                  <Avatar
                    size="small"
                    icon={<UserOutlined />}
                    style={{ marginRight: 8 }}
                  />
                  <span
                    className="user-email"
                    style={{
                      maxWidth: '120px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {user.email}
                  </span>
                </Button>
              </Dropdown>
            ) : (
              <Space size="small">
                <Link href="/auth/login">
                  <Button type="text" size="small">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button type="primary" size="small">
                    Sign Up
                  </Button>
                </Link>
              </Space>
            )}
          </Space>
        </div>

        {/* Mobile Menu Button */}
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setMobileMenuOpen(true)}
          className="mobile-menu-btn"
          style={{
            display: 'none',
            marginLeft: '8px',
          }}
        />
      </Header>

      {/* Mobile Drawer */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '1.2rem',
                fontWeight: 'bold',
                color: '#1890ff',
              }}
            >
              🎉 Holiday API
            </span>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        width={280}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ padding: '16px 0' }}>
          {/* Theme Toggle */}
          <div
            style={{ padding: '12px 24px', borderBottom: '1px solid #f0f0f0' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>Dark Mode</span>
              <Switch
                checkedChildren={<MoonOutlined />}
                unCheckedChildren={<SunOutlined />}
                checked={isDarkMode}
                onChange={toggleTheme}
                size="small"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <Menu
            mode="vertical"
            selectedKeys={[pathname]}
            style={{ border: 'none', background: 'transparent' }}
          >
            <Menu.Item key="/" onClick={() => handleMenuClick('/')}>
              Home
            </Menu.Item>
            <Menu.Item key="/docs" onClick={() => handleMenuClick('/docs')}>
              Documentation
            </Menu.Item>
            <Menu.Item
              key="/playground"
              onClick={() => handleMenuClick('/playground')}
            >
              Playground
            </Menu.Item>
            <Menu.Item
              key="/pricing"
              onClick={() => handleMenuClick('/pricing')}
            >
              Pricing
            </Menu.Item>
          </Menu>

          {/* User Section */}
          <div
            style={{
              padding: '16px 24px',
              borderTop: '1px solid #f0f0f0',
              marginTop: '16px',
            }}
          >
            {user ? (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px',
                    padding: '8px 0',
                  }}
                >
                  <Avatar
                    size="small"
                    icon={<UserOutlined />}
                    style={{ marginRight: 12 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {user.email}
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {user.subscription?.toUpperCase() || 'BASIC'}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <Button
                    type="text"
                    icon={<UserOutlined />}
                    onClick={() => handleMenuClick('/dashboard/profile')}
                    style={{ justifyContent: 'flex-start' }}
                    block
                  >
                    Profile
                  </Button>
                  <Button
                    type="text"
                    icon={<SettingOutlined />}
                    onClick={() => handleMenuClick('/dashboard/settings')}
                    style={{ justifyContent: 'flex-start' }}
                    block
                  >
                    Settings
                  </Button>
                  <Button
                    type="text"
                    icon={<LogoutOutlined />}
                    onClick={handleLogout}
                    style={{ justifyContent: 'flex-start', color: '#ff4d4f' }}
                    block
                  >
                    Logout
                  </Button>
                </div>
              </div>
            ) : (
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <Button
                  type="default"
                  onClick={() => handleMenuClick('/auth/login')}
                  block
                >
                  Login
                </Button>
                <Button
                  type="primary"
                  onClick={() => handleMenuClick('/auth/register')}
                  block
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </Drawer>

      <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-btn {
            display: flex !important;
          }

          .user-email {
            display: none !important;
          }
        }

        @media (max-width: 576px) {
          .ant-layout-header {
            padding: 0 12px !important;
          }
        }

        @media (min-width: 769px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }

        /* Improve mobile drawer styling */
        .ant-drawer-body {
          padding: 0 !important;
        }

        .ant-drawer-header {
          padding: 16px 24px !important;
          border-bottom: 1px solid #f0f0f0;
        }

        /* Better mobile menu items */
        .ant-menu-item {
          margin: 0 !important;
          padding: 12px 24px !important;
          height: auto !important;
          line-height: 1.5 !important;
        }

        /* Responsive logo */
        @media (max-width: 480px) {
          .ant-layout-header > div:first-child span {
            font-size: 1.1rem !important;
          }
        }
      `}</style>
    </>
  );
}
