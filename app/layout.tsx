import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';
import { DEFAULT_THEME, generateThemeCssVariables } from '@/lib/theme/colors';

export const metadata: Metadata = {
  title: 'TEAM J Silambam Academy | Traditional Tamil Martial Arts in Chennai',
  description: 'Premier Silambam academy in Chennai led by Chief Coach Dr.G. Jagadeesh. Preserving Tamil heritage, training champions from district to international levels.',
  keywords: ['Silambam', 'Martial Arts', 'Chennai', 'Tamil Nadu', 'Dr.G. Jagadeesh', 'Weapons Training', 'Valmiki Nagar'],
  authors: [{ name: 'TEAM J Silambam Academy' }],
  metadataBase: new URL('https://teamjsilambam.com'),
  openGraph: {
    title: 'TEAM J Silambam Academy | Traditional Tamil Martial Arts',
    description: 'Preserving Tradition, Developing Champions. Led by Chief Coach Dr.G. Jagadeesh.',
    url: 'https://teamjsilambam.com',
    siteName: 'TEAM J Silambam Academy',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cssVariables = generateThemeCssVariables(DEFAULT_THEME);

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Server-injected CSS variables preventing color flash */}
        <style dangerouslySetInnerHTML={{ __html: cssVariables }} />
      </head>
      <body className="min-h-screen flex flex-col bg-warm text-navy antialiased selection:bg-saffron/30 selection:text-navy">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
