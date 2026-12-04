import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  "title": {
    "absolute": "Contact Her Web Impact | Cardiff and South Wales"
  },
  "description": "Contact Her Web Impact CIC in Cardiff to bring a digital skills course to your organisation, work on a co-design project or volunteer as a mentor.",
  "alternates": {
    "canonical": "/contact"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Contact Her Web Impact | Cardiff and South Wales",
    "description": "Contact Her Web Impact CIC in Cardiff to bring a digital skills course to your organisation, work on a co-design project or volunteer as a mentor.",
    "url": "/contact"
  }
};

export default function ContactPage() {
  return (
    <div data-page="contact">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Contact us<span className="stop">.</span></h1><p>Want to support the mission, propose a collaboration or simply say hello? Get in touch.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="sec"><div className="wrap cols">
        <ContactForm />
        <div><h2>Other ways to reach us</h2>
          <dl className="facts"><dt>Email</dt><dd><a href="mailto:hello@herwebimpact.org.uk">hello@herwebimpact.org.uk</a></dd><dt>Phone</dt><dd><a href="tel:+447482501775">07482 501 775</a></dd></dl>
          <h2 style={{marginTop: "40px"}}>Ways to work with us</h2>
          <ul><li>Partner with us to bring digital skills workshops to your organisation</li><li>Collaborate on a community co-design project</li><li>Volunteer or become a digital skills mentor</li></ul>
          <h2 style={{marginTop: "40px"}}>Follow Her Web Impact</h2>
          <ul className="social">
            <li><a href="https://www.facebook.com/profile.php?id=61571986775664">Facebook</a></li>
            <li><a href="https://www.instagram.com/herwebimpactcic">Instagram</a></li>
            <li><a href="https://www.linkedin.com/company/her-web-impact-cic/">LinkedIn</a></li>
          </ul></div>
      </div></section>
    </div>
  );
}
