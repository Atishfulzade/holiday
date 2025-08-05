'use client';

import { ConfigProvider, theme, App } from 'antd';
import { useState, createContext, useContext } from 'react';
import './globals.css';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export default function ClientLayout({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <ConfigProvider
        theme={{
          algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            colorPrimary: '#1890ff',
            borderRadius: 6,
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
          },
          components: {
            Layout: {
              bodyBg: isDarkMode ? '#141414' : '#ffffff',
              headerBg: isDarkMode ? '#001529' : '#ffffff',
              footerBg: isDarkMode ? '#001529' : '#001529',
            },
            Card: {
              colorBgContainer: isDarkMode ? '#1f1f1f' : '#ffffff',
            },
            Table: {
              colorBgContainer: isDarkMode ? '#1f1f1f' : '#ffffff',
              headerBg: isDarkMode ? '#262626' : '#fafafa',
            },
          },
        }}
      >
        <App>{children}</App>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}
