import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Header, Footer } from '@/components/layout';
import { OrganizationJsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/config';
import SignupPopup from '@/components/ui/SignupPopup';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'OOPBUY Spreadsheets 2026 – Beste OOPBUY Spreadsheet Übersicht',
    template: '%s | OOPBUY Spreadsheets',
  },
  description: 'Die umfassendste OOPBUY Spreadsheet Sammlung 2026. Finde die besten Produkte mit QC-Fotos, Preisvergleichen und verifizierten Verkäufern für Deutschland.',
  keywords: siteConfig.keywords,
  authors: [{ name: 'OOPBUY Spreadsheets Team' }],
  creator: 'OOPBUY Spreadsheets',
  publisher: 'OOPBUY Spreadsheets',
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
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'de-DE': siteConfig.url,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'OOPBUY Spreadsheets 2026 – Beste OOPBUY Spreadsheet Übersicht',
    description: 'Die umfassendste OOPBUY Spreadsheet Sammlung 2026. Finde die besten Produkte mit QC-Fotos und verifizierten Verkäufern.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'OOPBUY Spreadsheets 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OOPBUY Spreadsheets 2026',
    description: 'Die beste OOPBUY Spreadsheet Sammlung für Deutschland',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'shopping',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <OrganizationJsonLd />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
        <script
          id="sa-dynamic-optimization"
          data-uuid="baca00ba-6fec-4b0b-99d5-525f61b533ba"
          dangerouslySetInnerHTML={{
            __html: `(function(){var s=document.createElement("script");s.setAttribute("nowprocket","");s.setAttribute("nitro-exclude","");s.type="text/javascript";s.id="sa-dynamic-optimization-loader";s.dataset.uuid="baca00ba-6fec-4b0b-99d5-525f61b533ba";s.src="https://dashboard.searchatlas.com/scripts/dynamic_optimization.js";document.head.appendChild(s);})();`
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <SignupPopup />
      </body>
    </html>
  );
}
