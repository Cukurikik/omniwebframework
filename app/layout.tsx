import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#002FA7',
};

export const metadata: Metadata = {
  title: 'OMNI Framework | The World\'s First Polylingual Runtime',
  description: '15 Languages, 1 Universal AST. The ultimate polyglot framework for enterprise.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;800&display=swap" rel="stylesheet" />
        <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@300,500,800,900&f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#040405] text-[#f4f4f5] antialiased font-satoshi selection:bg-[#002FA7] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
