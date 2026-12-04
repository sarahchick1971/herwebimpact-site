import type { MetadataRoute } from 'next';

const base = 'https://www.herwebimpact.org.uk';
const routes = ['', '/programmes', '/work-with-us', '/our-impact', '/about', '/contact', '/her-digital-empowerment-report', '/accessibility', '/privacy', '/cookies'];

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified is the date the site was last built.
  const lastModified = new Date();
  return routes.map((route) => ({ url: base + route, lastModified }));
}
