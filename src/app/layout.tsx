import '../index.css';
import { Metadata } from 'next';
import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';

export const metadata: Metadata = {
    title: 'Evecture Studio | Premium Design Agency',
    description: 'Evecture Studio is a modern design agency creating eye-catching minimalist digital experiences. We specialize in branding, web design, and digital transformation.',
    keywords: 'design agency, branding, web design, digital agency, creative studio, UI/UX design',
    authors: [{ name: 'Evecture Studio' }],
    openGraph: {
        type: 'website',
        url: 'https://evecture.studio/',
        title: 'Evecture Studio | Premium Design Agency',
        description: 'Evecture Studio is a modern design agency creating eye-catching minimalist digital experiences.',
        images: [{ url: 'https://evecture.studio/og-image.jpg' }],
        siteName: 'Evecture Studio',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Evecture Studio | Premium Design Agency',
        description: 'Evecture Studio is a modern design agency creating eye-catching minimalist digital experiences.',
        images: ['https://evecture.studio/og-image.jpg'],
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" type="image/x-icon" href="/favicon/favicon.ico" />
                <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
                <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
                <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
                <link rel="manifest" href="/favicon/site.webmanifest" />
                <meta name="theme-color" content="#1a1a1a" />
                <meta name="msapplication-TileColor" content="#1a1a1a" />

                {/* Fonts */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet" />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: `
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Evecture Studio",
          "alternateName": "Evecture",
          "url": "https://evecture.studio",
          "logo": "https://evecture.studio/evecture.svg",
          "description": "Premium design agency creating eye-catching minimalist digital experiences",
          "sameAs": [],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "url": "https://evecture.studio/contact"
          }
        }
        ` }} />
            </head>
            <body>
                <Preloader />
                <ScrollToTop />
                {children}
            </body>
            {/* Install Google Tag Manager and Analytics with example data. Update the IDs below with real tracking IDs when ready. */}
            <GoogleTagManager gtmId="GT-P8RZ57P8" />
            <GoogleAnalytics gaId="G-R040X8VQN5" />
        </html>
    );
}
