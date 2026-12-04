import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import Analytics from '@/components/Analytics';
import CookieBanner from '@/components/CookieBanner';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JumpLinks from '@/components/JumpLinks';
import { sharedOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.herwebimpact.org.uk'),
  title: 'Her Web Impact',
  openGraph: sharedOpenGraph,
  twitter: { card: 'summary_large_image' },
  // Google Search Console ownership check. Set GOOGLE_SITE_VERIFICATION on the host
  // (or in .env.local) to the code Search Console gives you. Nothing is added if it is not set.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

// Outfit is served from this site (no request to Google Fonts). next/font preloads it and
// sizes the fallback font to match, so text does not jump when the font arrives.
const outfit = localFont({
  src: [
    { path: './fonts/outfit-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/outfit-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/outfit-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-outfit',
  display: 'swap',
  fallback: ['Segoe UI', 'Arial', 'sans-serif'],
});

// Runs before the page is first drawn, so nothing jumps afterwards:
// - "cookie-chosen" hides the cookie banner for visitors who accepted before
//   (a rejection is never saved, so those visitors are asked again on every visit)
// - "zoom" switches on the home page scroll effect unless the visitor asked for reduced motion
const earlyScript = `try{var c=document.documentElement.classList;if(localStorage.getItem('hwi-cookie-choice')==='accepted')c.add('cookie-chosen');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('zoom');}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={outfit.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to main content</a>
        <CookieBanner />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JumpLinks />
        {/* Google Analytics: only after the visitor accepts analytics cookies */}
        <Analytics />
        {/* Vercel Web Analytics and Speed Insights: no cookies, anonymous page counts and page speed.
            They only send data on the live Vercel site, not in development. */}
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
