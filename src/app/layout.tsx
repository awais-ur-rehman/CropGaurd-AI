import type { Metadata, Viewport } from 'next';
import './globals.css';
import BottomNav from '@/components/layout/BottomNav';
import OfflineBanner from '@/components/layout/OfflineBanner';

export const metadata: Metadata = {
  title: 'CropGuard AI - Crop Disease Detection',
  description: 'AI-powered crop disease detection for smallholder farmers. Works offline.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'CropGuard',
  },
};

export const viewport: Viewport = {
  themeColor: '#0C0A08',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js')})}`,
          }}
        />
      </head>
      <body className="bg-soil-950 text-soil-200 font-sans min-h-screen">
        <OfflineBanner />
        <main className="max-w-app mx-auto pb-nav-safe">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
