import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "日本生存手册 | 外国人在日生活指南",
  description: "专为在日长期居留的外国人（尤其是中文用户）整理的生活指南，涵盖住民票、银行开户、租房、签证等内容",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full bg-gray-50 antialiased">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
        <footer className="border-t border-gray-200 bg-white mt-12">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
            <p>本手册内容仅供参考，具体情况请以官方机构最新规定为准</p>
            <p className="mt-1">日本生存手册 · 持续更新中</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
