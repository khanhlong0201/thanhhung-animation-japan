// src/app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { getSiteConfig } from '@/lib/data';

const siteConfig = getSiteConfig();

export const metadata: Metadata = {
  title: siteConfig.shopName,
  description: siteConfig.bio,
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <main className="min-h-screen bg-transparent pb-20">
          {children}
        </main>
      </body>
    </html>
  );
}
