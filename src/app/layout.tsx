import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { ScriptProps } from 'next/script';

export const metadata: Metadata = {
  title: {
    default: 'TerraMind',
    template: '%s | TerraMind',
  },
  description: 'Intelligent agriculture assistance for every farmer.',
};

const ThemeScript = () => {
  const script = `
    (function() {
      const themeColor = localStorage.getItem('themeColor');
      if (themeColor) {
        document.documentElement.style.setProperty('--primary', themeColor);
      }
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
