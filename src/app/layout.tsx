import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import { SkipToContent } from "@/components/common/SkipToContent";
import { ScrollControls } from "@/components/layout/ScrollControls";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...createPageMetadata(siteConfig.name, "/"),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  ...(siteConfig.url ? { metadataBase: siteConfig.url } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SkipToContent />
        {children}
        <ScrollControls />
      </body>
    </html>
  );
}
