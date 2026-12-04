// Open Graph details shared by every page (used when a link to the site is shared on social media).
// In Next.js a page's own `openGraph` block replaces the one in app/layout.tsx rather than adding to it,
// so each page spreads these in: openGraph: { ...sharedOpenGraph, title, description, url }.
export const sharedOpenGraph = {
  type: 'website' as const,
  siteName: 'Her Web Impact',
  locale: 'en_GB',
  images: [
    {
      url: '/opengraph-image.png',
      width: 1200,
      height: 630,
      alt: 'Her Web Impact: Technology should work for everyone. Free digital skills courses in Cardiff and South Wales.',
    },
  ],
};
