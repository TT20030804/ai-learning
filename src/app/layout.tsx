import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "每日AI学习",
  description: "为文科生设计的AI学习平台",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {/* 桌面端顶部导航 */}
        <nav className="glass sticky top-0 z-50 hidden md:block">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-800">每日AI学习</h1>
              <div className="flex gap-8">
                <Link href="/" className="text-gray-600 hover:text-blue-600 transition font-medium">首页</Link>
                <Link href="/cards" className="text-gray-600 hover:text-blue-600 transition font-medium">知识卡片</Link>
                <Link href="/articles" className="text-gray-600 hover:text-blue-600 transition font-medium">每日文章</Link>
                <Link href="/learned" className="text-gray-600 hover:text-blue-600 transition font-medium">已学知识</Link>
                <Link href="/checkin" className="text-gray-600 hover:text-blue-600 transition font-medium">打卡</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* 移动端底部导航 */}
        <div className="mobile-nav md:hidden">
          <Link href="/" className="active">
            <span>🏠</span>
            <span>首页</span>
          </Link>
          <Link href="/cards">
            <span>📚</span>
            <span>卡片</span>
          </Link>
          <Link href="/articles">
            <span>📰</span>
            <span>文章</span>
          </Link>
          <Link href="/learned">
            <span>📖</span>
            <span>已学</span>
          </Link>
          <Link href="/checkin">
            <span>✅</span>
            <span>打卡</span>
          </Link>
        </div>

        <main className="max-w-4xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
