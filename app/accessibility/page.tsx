import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  "title": {
    "absolute": "Accessibility | Her Web Impact"
  },
  "description": "How we make this website work for everyone, and how to tell us if it does not.",
  "alternates": {
    "canonical": "/accessibility"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Accessibility | Her Web Impact",
    "description": "How we make this website work for everyone, and how to tell us if it does not.",
    "url": "/accessibility"
  }
};

export default function AccessibilityPage() {
  return (
    <div data-page="accessibility">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Accessibility<span className="stop">.</span></h1><p>How we make this website work for everyone, and how to tell us if it does not.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>
      <section className="sec"><div className="wrap narrow statement">
        <p>This statement applies to the Her Web Impact website, www.herwebimpact.org.uk. The website is run by Her Web Impact CIC.</p>
        <p>We want as many people as possible to be able to use this website.</p>

        <h2>Using this website</h2>
        <p>You should be able to:</p>
        <ul>
          <li>zoom in up to 200% without text spilling off the screen</li>
          <li>use the website on a phone or a small screen without scrolling sideways</li>
          <li>move around the website using only a keyboard</li>
          <li>skip straight to the main content of each page</li>
          <li>use the website with a screen reader</li>
          <li>turn off the animation on the home page, using the reduced motion setting on your device</li>
          <li>read most of the website in plain English</li>
        </ul>
        <p><a href="https://mcmw.abilitynet.org.uk/">AbilityNet has advice on making your device easier to use</a> if you have a disability.</p>

        <h2>How accessible this website is</h2>
        <p>We built this website to meet the Web Content Accessibility Guidelines (WCAG) version 2.2 at level AA.</p>
        <p>We do not know of any parts of this website that fail this standard.</p>
        <p>Links to other websites, including our social media pages, are outside our control and may not meet the same standard.</p>

        <h2>Ask for information in another format</h2>
        <p>If you need anything on this website in another format, such as large print, a Word document or easy read, contact us:</p>
        <ul>
          <li>email <a href="mailto:hello@herwebimpact.org.uk">hello@herwebimpact.org.uk</a></li>
          <li>call <a href="tel:+447482501775">07482 501 775</a></li>
        </ul>
        <p>We will consider your request and reply within 2 to 3 working days.</p>

        <h2>Tell us about a problem</h2>
        <p>We are always looking to improve this website. If you find something that does not work for you, or you think we are not meeting the standard, email <a href="mailto:hello@herwebimpact.org.uk">hello@herwebimpact.org.uk</a>.</p>
        <p>It helps if you tell us:</p>
        <ul>
          <li>the page you were on</li>
          <li>what you were trying to do</li>
          <li>the device and any assistive technology you were using</li>
        </ul>

        <h2>If you are not happy with our response</h2>
        <p>If you contact us about a problem and are not happy with how we respond, you can contact the <a href="https://www.equalityadvisoryservice.com/">Equality Advisory and Support Service</a>.</p>

        <h2>How we tested this website</h2>
        <p>We tested this website on 24 November 2026. We checked every page using:</p>
        <ul>
          <li>automated accessibility testing</li>
          <li>a keyboard only</li>
          <li>screen readers NVDA and VoiceOver</li>
          <li>200% zoom and a 320 pixel wide screen</li>
          <li>the reduced motion setting</li>
        </ul>
        <p>The testing was carried out by Her Web Solutions.</p>

        <h2>About this statement</h2>
        <p>This statement was prepared on 24 November 2026. We will review it at least once a year and whenever we make a major change to the website.</p>
      </div></section>
    </div>
  );
}
