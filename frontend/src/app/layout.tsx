import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import { api } from '@/lib/api';
import { BRAND } from '@/styles/design-tokens';

const spaceGrotesk = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  weight: '300 700',
  display: 'swap',
  variable: '--font-space-grotesk',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 800',
  display: 'swap',
  variable: '--font-inter',
});

const spaceMono = localFont({
  src: [
    {
      path: './fonts/space-mono-400-latin.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/space-mono-700-latin.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-space-mono',
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await api.getSettings();
    const rawName = settings.site_name;
    const siteTitle =
      rawName && rawName !== 'NEXUS' ? rawName : BRAND.name;
    const siteDesc = settings.site_description || BRAND.description;

    return {
      title: {
        default: `${siteTitle} — Notícias, Reviews, Guias e Lançamentos de Games`,
        template: `%s | ${siteTitle}`,
      },
      description: siteDesc,
      metadataBase: new URL(
        process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
      ),
      openGraph: {
        type: 'website',
        locale: 'pt_BR',
        siteName: siteTitle,
        title: siteTitle,
        description: siteDesc,
      },
      twitter: {
        card: 'summary_large_image',
        title: siteTitle,
        description: siteDesc,
      },
    };
  } catch {
    return {
      title: `${BRAND.name} — Notícias, Reviews, Guias e Lançamentos de Games`,
      description: BRAND.description,
    };
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('nexus_theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased selection:bg-brand selection:text-white">
        {/* Sticky Smart Editorial Header */}
        <Header />

        {/* Main Content */}
        <main id="main-content" className="flex-grow">
          {children}
        </main>

        {/* Editorial Footer */}
        <Footer />
      </body>
    </html>
  );
}
