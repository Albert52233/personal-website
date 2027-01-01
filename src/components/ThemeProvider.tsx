"use client";

import { ConfigProvider, theme } from "antd";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1967d2",
          colorTextSecondary: "#5f6368",
          borderRadius: 6,
          fontFamily: '"Hanken Grotesk", Arial, sans-serif',
        },
        algorithm: theme.defaultAlgorithm,
      }}
    >
      {children}
    </ConfigProvider>
  );
}
