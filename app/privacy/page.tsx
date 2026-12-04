import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import Link from 'next/link';

export const metadata: Metadata = {
  "title": {
    "absolute": "Privacy | Her Web Impact"
  },
  "description": "What information we collect and what we do with it.",
  "alternates": {
    "canonical": "/privacy"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Privacy | Her Web Impact",
    "description": "What information we collect and what we do with it.",
    "url": "/privacy"
  }
};

export default function PrivacyPage() {
  return (
    <div data-page="privacy">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Privacy<span className="stop">.</span></h1><p>What information we collect and what we do with it.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>
      <section className="sec"><div className="wrap narrow statement">
        <p>This notice explains what personal information Her Web Impact collects through this website, why we collect it and what your rights are.</p>

        <h2>Who we are</h2>
        <p>Her Web Impact CIC is the data controller for this website. We are a Community Interest Company registered in England and Wales, company number 16524652. We are registered with the Information Commissioner’s Office (ICO), registration number ZC114129.</p>
        <p>If you have a question about your information, email <a href="mailto:hello@herwebimpact.org.uk">hello@herwebimpact.org.uk</a> or call <a href="tel:+447482501775">07482 501 775</a>.</p>

        <h2>What we collect and why</h2>
        <h3>When you contact us</h3>
        <p>If you use our contact form, email us or phone us, we collect your name, your contact details and whatever you tell us in your message. We use this to reply to you and to deal with your enquiry.</p>
        <p>If you register your interest in a programme, we use your details to tell you about that programme when dates are confirmed.</p>
        <p>Our lawful basis is legitimate interests. We need this information to answer you.</p>
        <h3>When you visit this website</h3>
        <p>Our website host counts page visits and measures how fast pages load. This uses no cookies and the figures are anonymous. Our lawful basis is legitimate interests, because we need to know the website is working and being used.</p>
        <p>If you accept analytics cookies, Google Analytics also collects information about how you use the website, such as which pages you visit and which links you select. We use it to improve the website. It does not tell us who you are.</p>
        <p>Our lawful basis for Google Analytics is your consent. You can change your mind at any time on our <Link href="/cookies">Cookies page</Link>.</p>
        <h3>When you take part in a programme</h3>
        <p>If you join one of our courses or workshops, we will give you a separate privacy notice that explains what we collect for that programme.</p>

        <h2>Who we share it with</h2>
        <p>We do not sell your information. We do not share it for marketing.</p>
        <p>We use trusted suppliers to run this website and our email. They only handle your information on our instructions.</p>
        <p>Our suppliers are:</p>
        <ul>
          <li><strong>Vercel</strong>, which hosts this website and provides anonymous visit and page speed figures</li>
          <li><strong>Google Workspace</strong>, which runs our email</li>
          <li><strong>Google Analytics</strong>, which counts visits to this website if you accept analytics cookies</li>
          <li><strong>Formspree</strong>, which sends messages from our contact form to our email</li>
        </ul>
        <p>Vercel, Google and Formspree may store information outside the UK, including in the United States. When they do, it is protected by safeguards approved under UK data protection law.</p>
        <p>We may have to share information if the law requires it, or if we are worried about someone’s safety.</p>

        <h2>How long we keep it</h2>
        <p>We keep enquiries for 12 months after our last contact with you, then delete them.</p>
        <p>We keep your details from registering interest in a programme until that programme has run, or until you ask us to remove them.</p>
        <p>We use Google Analytics. Analytics information is kept by Google for 2 months, then deleted automatically.</p>

        <h2>Your rights</h2>
        <p>Under data protection law you can ask us to:</p>
        <ul>
          <li>give you a copy of the information we hold about you</li>
          <li>correct information that is wrong</li>
          <li>delete your information</li>
          <li>stop or limit how we use your information</li>
          <li>send your information to you or another organisation in a format you can reuse</li>
        </ul>
        <p>You can also object to how we use your information, and withdraw your consent where we rely on it.</p>
        <p>To use any of these rights, email <a href="mailto:hello@herwebimpact.org.uk">hello@herwebimpact.org.uk</a>. It is free, and we will reply within one month.</p>

        <h2>How to complain</h2>
        <p>If you are unhappy with how we have used your information, please tell us first so we can try to put it right.</p>
        <p>You can also complain to the Information Commissioner’s Office. Visit <a href="https://ico.org.uk/make-a-complaint/">the ICO’s complaints page</a> or call 0303 123 1113.</p>

        <h2>Changes to this notice</h2>
        <p>This notice was last updated on 4 December 2026. If we change how we use your information, we will update this page.</p>
      </div></section>
    </div>
  );
}
