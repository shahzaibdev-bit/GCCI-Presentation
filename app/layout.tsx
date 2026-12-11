import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({ src: './fonts/inter-latin.woff2', weight: '100 900', variable: '--font-inter', display: 'swap' });
const sora = localFont({ src: './fonts/sora-latin.woff2', weight: '100 800', variable: '--font-sora', display: 'swap' });
const jetbrains = localFont({ src: './fonts/jetbrains-mono-latin.woff2', weight: '400 600', variable: '--font-jetbrains', display: 'swap', adjustFontFallback: false });

export const metadata: Metadata = {
  title: 'BugChase × GCCI — Integrated ERP Proposal',
  description: 'How BugChase will connect membership, finance and governance for the Gujranwala Chamber of Commerce & Industry.',
  icons: { icon: '/brand/bugchase-icon.png' },
};

export const viewport: Viewport = { themeColor: '#0a0a0b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
