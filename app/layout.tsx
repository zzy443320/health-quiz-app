import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "健康体态测评 | BetterMe Quiz",
  description: "3步定制你的专属健康计划，AI智能分析你的身体数据",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="h-full antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
