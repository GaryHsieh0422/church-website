import type { Metadata } from "next";
import "../app/globals.css";
import LayoutContent from "@/components/layout-content";

export const metadata: Metadata = {
  title:
    "中國基督教播道會雅博堂-Evangelical Free Church of China breezy church",
  description:
    "中國基督教播道會雅博堂-Evangelical Free Church of China breezy church",
  icons: {
    icon: "/church_logo.png",
    apple: "/church_logo.png",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="flex flex-col min-h-screen">
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
