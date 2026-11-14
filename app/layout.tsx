import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/providers/Providers";
import { ChatWidget } from "@/components/widget/ChatWidget";
import { MobileTabBar } from "@/components/layout/MobileTabBar";

export const metadata: Metadata = {
  title: "دستیار هوش مصنوعی ایرانی | ChatAiBase",
  description:
    "سامانه چت‌بات هوش مصنوعی ایرانی با پشتیبانی از مدل‌های درنا، مارال، سینا و آوا با نکست‌جی‌اس و وب‌سوکت",
  icons: {
    icon: [
      { url: "/tabbar-icon.png", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/tabbar-icon.png",
    apple: "/tabbar-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" data-theme="dark">
      <head>
        <link rel="icon" href="/tabbar-icon.png" sizes="any" />
        <link rel="apple-touch-icon" href="/tabbar-icon.png" />
      </head>
      <body>
        <Providers>
          {children}
          <ChatWidget />
          <MobileTabBar />
        </Providers>
      </body>
    </html>
  );
}
