import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import { COLORS } from '@/constants';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const BASE_URL = 'https://labsliva.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Labs Liva — Elite Software Engineering',
    template: '%s | Labs Liva',
  },
  description:
    'We architect, build, and launch precision-engineered software for any budget. Full-stack, enterprise-grade, obsessively crafted.',
  keywords: [
    'software development agency',
    'affordable software development',
    'full-stack development',
    'SaaS platform development',
    'enterprise software',
    'React Native mobile apps',
    'Next.js agency',
    'custom software',
    'web application development',
    'website development',
  ],
  authors: [{ name: 'Labs Liva' }],
  creator: 'Labs Liva',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Labs Liva',
    title: 'Labs Liva — Elite Software Engineering',
    description:
      'Precision-engineered software for any budget. Tell us what you need — we build it.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Labs Liva — Elite Software Engineering',
    description:
      'Precision-engineered software for any budget. Tell us what you need — we build it.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: COLORS.surface.dark },
    { media: '(prefers-color-scheme: light)', color: COLORS.surface.page },
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Labs Liva',
  url: BASE_URL,
  logo: `${BASE_URL}/favicon.ico`,
  email: 'support@labsliva.com',
  description:
    'Elite software engineering for any budget. Websites, web apps, SaaS platforms, mobile apps, and more.',
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        {/* Preventing flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('liva-theme');var c=t==='light'?'light':'dark';document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(c);})();`,
          }}
        />
        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} bg-background text-foreground bg-page text-hi overflow-x-hidden antialiased`}
      >
        {/* Skipping to content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground focus:outline-none"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScroll>
            <CustomCursor />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
