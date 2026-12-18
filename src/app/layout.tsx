import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono, Public_Sans } from 'next/font/google';
import './globals.css';
import { QuoteProvider } from '../context/QuoteContext';
import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { QuoteModal } from '../components/QuoteModal';
import { EMAIL_ADDRESS, FACEBOOK_URL, X_URL, PHONE_E164 } from '../data/contact';

const archivo = Archivo({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-archivo', display: 'swap' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' });
const publicSans = Public_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-public-sans', display: 'swap' });

const SITE_URL = 'https://uscontainersolutions.com';
const TITLE = 'Shipping Container for Sale | New & Used Units Nationwide';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description:
    'Buy a new or used shipping container for sale: 20ft and 40ft units, offices and container homes, delivered from 5 US depots. Find one near you and get a quote.',
  openGraph: {
    type: 'website',
    siteName: 'US Container Solutions',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'US Container Solutions' }],
    title: TITLE,
    description: 'Buy new, used, and custom-modified shipping containers with fast nationwide US delivery from five major port hubs.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.png'],
    title: TITLE,
    description: 'New, used, and custom-modified ISO shipping containers delivered across all 50 states.',
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'US Container Solutions',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.webp`,
      image: `${SITE_URL}/og.png`,
      description: 'Supplier of new, used, and custom-modified ISO shipping containers across the United States.',
      foundingDate: '2010',
      email: EMAIL_ADDRESS,
      telephone: PHONE_E164,
      areaServed: { '@type': 'Country', name: 'United States' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '4820 Port Industrial Pkwy, Suite 300',
        addressLocality: 'Houston',
        addressRegion: 'TX',
        postalCode: '77012',
        addressCountry: 'US',
      },
      sameAs: [FACEBOOK_URL, X_URL],
      contactPoint: { '@type': 'ContactPoint', telephone: PHONE_E164, email: EMAIL_ADDRESS, contactType: 'sales', areaServed: 'US', availableLanguage: 'English' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'US Container Solutions',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} ${publicSans.variable}`}>
      <body className="bg-[#F8FAFC] text-[#0A2342] antialiased selection:bg-[#ED8936]/25 selection:text-[#0A2342]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <QuoteProvider>
          <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A2342]">
            <TopBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <QuoteModal />
          </div>
        </QuoteProvider>
      </body>
    </html>
  );
}
