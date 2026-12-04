import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import CookieSettings from '@/components/CookieSettings';

export const metadata: Metadata = {
  "title": {
    "absolute": "Cookies | Her Web Impact"
  },
  "description": "The cookies this website uses and how to turn them off.",
  "alternates": {
    "canonical": "/cookies"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Cookies | Her Web Impact",
    "description": "The cookies this website uses and how to turn them off.",
    "url": "/cookies"
  }
};

export default function CookiesPage() {
  return (
    <div data-page="cookies">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Cookies<span className="stop">.</span></h1><p>The cookies this website uses and how to turn them off.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>
      <section className="sec"><div className="wrap narrow">
        <h2>What cookies are</h2>
        <p>Cookies are small files saved on your phone, tablet or computer when you visit a website.</p>
        <h2>Essential cookies</h2>
        <p>These make the website work. They remember your cookie choice so we do not ask you again on every page. If you accept analytics cookies, we remember that on your device. If you reject them, we only remember it for your current visit, so we will ask again the next time you come to the website. They do not need your permission.</p>
        <h2>Analytics cookies</h2>
        <p>With your permission, we use analytics cookies to count visits and see which pages people use. This helps us improve the website. They are off unless you accept them.</p>
        <p>We use Google Analytics. It sets these cookies:</p>
        <ul>
          <li><strong>_ga</strong> tells one visitor apart from another using a random number. It lasts 2 years.</li>
          <li><strong>_ga_</strong> followed by a code remembers your current visit. It lasts 2 years.</li>
        </ul>
        <p>Google runs Google Analytics. <a href="https://policies.google.com/technologies/partner-sites">Read how Google uses information from websites that use its services</a>.</p>
        <h2>Statistics that do not use cookies</h2>
        <p>Our website host, Vercel, counts page visits and measures how fast pages load. It does not use cookies and does not store anything on your device. The figures are anonymous, so they cannot be used to identify you or follow you to other websites.</p>
        <p>Your cookie choice does not change this, because no cookies are involved. <a href="https://vercel.com/docs/analytics/privacy-policy">Read how Vercel Web Analytics protects privacy</a>.</p>
        <h2>Change your cookie settings</h2>
        <CookieSettings />
      </div></section>
    </div>
  );
}
