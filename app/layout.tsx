import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://raznet-solutions.vercel.app'),
  title: 'Raznet Solutions — Corporate Website',
  description:
    'Raznet Solutions (Pty) Ltd — Intelligent Technology. Practical Innovation. Business Transformation. Designing, building and supporting useful digital products for African organisations.',
  robots: 'index,follow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
