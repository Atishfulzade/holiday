'use client';

import { Layout, Menu, Button, Switch, Space, Dropdown, Avatar, message } from 'antd';
import {
  UserOutlined,
  MoonOutlined,
  SunOutlined,
  LogoutOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { apiRequest } from '../utils/apiRequest';

const { Header } = Layout;

export default function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { isDarkMode, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout =async () => {
    try {
      await apiRequest('/users/logout', {
        method: 'POST',
        token: localStorage.getItem('accessToken'),
      });
       localStorage.removeItem('accessToken');
       localStorage.removeItem('userData');
       localStorage.removeItem('apiKey');
       setUser(null);
       router.push('/');
    } catch (error) {
      message.error("Error logout")
    }
   
  };

  const userMenu = {
    items: [
      {
        key: 'profile',
        icon: <UserOutlined />,
        label: 'Profile',
        onClick: () => router.push('/dashboard/profile'),
      },
      {
        key: 'settings',
        icon: <SettingOutlined />,
        label: 'Settings',
        onClick: () => router.push('/dashboard/settings'),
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

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        background: isDarkMode ? '#001529' : '#fff',
        borderBottom: `1px solid ${isDarkMode ? '#303030' : '#f0f0f0'}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link
          href="/"
          style={{ display: 'flex', alignItems: 'center', marginRight: 32 }}
        >
          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#1890ff',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            🎉 Holiday API
          </div>
        </Link>
        <Menu
          mode="horizontal"
          selectedKeys={[pathname]}
          items={menuItems}
          style={{
            border: 'none',
            background: 'transparent',
            minWidth: 400,
          }}
        />
      </div>

      <Space>
        <Switch
          checkedChildren={<MoonOutlined />}
          unCheckedChildren={<SunOutlined />}
          checked={isDarkMode}
          onChange={toggleTheme}
        />

        {user ? (
          <Dropdown menu={userMenu} placement="bottomRight">
            <Button
              type="text"
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <Avatar
                size="small"
                icon={<UserOutlined />}
                style={{ marginRight: 8 }}
              />
              {user.email}
            </Button>
          </Dropdown>
        ) : (
          <Space>
            <Link href="/auth/login">
              <Button type="text">Login</Button>
            </Link>
            <Link href="/auth/register">
              <Button type="primary">Sign Up</Button>
            </Link>
          </Space>
        )}
      </Space>
    </Header>
  );
}
