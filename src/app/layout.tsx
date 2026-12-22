import type { Metadata, Viewport } from "next";
import "@fontsource/zen-maru-gothic/latin-500.css";
import "@fontsource/zen-maru-gothic/latin-700.css";
import "lxgw-wenkai-webfont/lxgwwenkai-regular.css";
import "lxgw-wenkai-webfont/lxgwwenkai-bold.css";
import "./globals.css";

/** 部署到 Vercel 后，把 NEXT_PUBLIC_SITE_URL 填成你的正式域名，分享链接和预览图才会是对的 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hmz-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HMZ · 空门苍主题的个人小站",
    template: "%s · HMZ",
  },
  description: "HMZ 的个人网站。一名男高中生，空门苍的忠实粉丝。",
  keywords: ["HMZ", "空门苍", "Sorakado Ao", "Summer Pockets", "个人网站"],
  openGraph: {
    title: "HMZ · 空门苍主题的个人小站",
    description: "一名男高中生，空门苍的忠实粉丝。",
    url: siteUrl,
    siteName: "HMZ 的小站",
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "HMZ 的个人小站" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HMZ · 空门苍主题的个人小站",
    description: "一名男高中生，空门苍的忠实粉丝。",
    images: ["/images/og.jpg"],
  },
  icons: {
    icon: "/images/avatar.webp",
    apple: "/images/avatar.webp",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f8fd",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
