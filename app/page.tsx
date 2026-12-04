import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import HeroZoom from '@/components/HeroZoom';

const organisation = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "name": "Her Web Impact CIC",
  "alternateName": "Her Web Impact",
  "url": "https://www.herwebimpact.org.uk/",
  "logo": "https://www.herwebimpact.org.uk/images/hwi-logo.svg",
  "sameAs": [
    "https://www.facebook.com/profile.php?id=61571986775664",
    "https://www.instagram.com/herwebimpactcic",
    "https://www.linkedin.com/company/her-web-impact-cic/"
  ],
  "description": "Community Interest Company in Cardiff running free digital skills courses for women and co-designing digital tools with communities across South Wales.",
  "email": "hello@herwebimpact.org.uk",
  "telephone": "+44 7482 501775",
  "foundingDate": "2025-06-17",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "37 Ninian Park Road",
    "addressLocality": "Cardiff",
    "postalCode": "CF11 6HW",
    "addressCountry": "GB"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Cardiff"
    },
    {
      "@type": "AdministrativeArea",
      "name": "South Wales"
    }
  ],
  "knowsAbout": [
    "Digital inclusion",
    "Digital skills training",
    "Community co-design",
    "Online safety"
  ]
};

export const metadata: Metadata = {
  "title": {
    "absolute": "Her Web Impact | Free digital skills courses in Cardiff"
  },
  "description": "Her Web Impact is a Community Interest Company in Cardiff. We run free digital skills courses for women and co-design digital tools with communities.",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Her Web Impact | Free digital skills courses in Cardiff",
    "description": "Her Web Impact is a Community Interest Company in Cardiff. We run free digital skills courses for women and co-design digital tools with communities.",
    "url": "/"
  }
};

export default function HomePage() {
  return (
    <div data-page="home">
      <HeroZoom />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      <section className="hero on-dark" id="top" aria-labelledby="hero-h">
        <div className="stage">
          <div className="wrap" id="hero-text">
            <h1 id="hero-h">Technology should work for <span className="mark">everyone<svg aria-hidden="true" viewBox="0 0 300 22" preserveAspectRatio="none"><path d="M4 8 Q150 24 296 8" fill="none" stroke="#AE72F8" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke"/></svg></span><span className="stop" id="stop">.</span></h1>
            <p className="cue" id="cue"><a href="#answer">
              <svg aria-hidden="true" width="20" height="28" viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v22M3 17l7 7 7-7"/></svg>
              Skip the intro</a></p>
          </div>
          <div className="window" id="window" aria-hidden="true"></div>
        </div>
      </section>

      <section className="answer on-brand" id="answer">
        <div className="wrap">
          <p className="line">We make sure it does<span className="stop">.</span></p>
          <p className="sub">Her Web Impact is a Community Interest Company in Cardiff, supporting digital inclusion and women-led tech across South Wales. We make digital tools with communities, not just for them.</p>
        </div>
      </section>
      <div style={{background: "#AE72F8"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="doors" aria-label="What we do">
        <div className="wrap grid">
          <div className="door"><div className="in">
            <p className="eyebrow">For communities, funders and partners</p>
            <h2>Free digital skills courses that build confidence</h2>
            <ul>
              <li><Link href="/programmes">Her Digital Empowerment</Link></li>
              <li><Link href="/programmes">Digital skills for work</Link></li>
              <li><Link href="/programmes">Their Future, Their Identity</Link></li>
            </ul>
            <p className="push"><Link className="btn" href="/programmes">See our digital skills programmes</Link></p>
          </div></div>
          <div className="door dark"><div className="in on-dark">
            <p className="eyebrow">For organisations</p>
            <h2>Work with us</h2>
            <p className="body">Bring a digital skills course to your organisation, run a co-design project with us, or support our work as a funder or volunteer.</p>
            <p className="push"><Link className="btn light" href="/work-with-us">Find out how to work with us</Link></p>
          </div></div>
        </div>
      </section>

      <svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#F3F4F6"/></svg>
      <section className="voice" aria-label="In participants' words">
        <div className="wrap grid">
          <div className="frame"><Image className="shot" src="/images/workshop-circle.jpg" width={900} height={900} alt="A participant, seen from behind, working on a laptop during a Her Web Impact digital skills workshop in Cardiff." /></div>
          <blockquote>
            <p>“I used to be afraid of using computers but now I’m not anymore.”</p>
            <footer>Programme participant, Her Digital Empowerment, Cardiff, May 2026</footer>
          </blockquote>
        </div>
      </section>

      <div style={{background: "#F3F4F6"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#111827"/></svg></div>
      <section className="proof on-dark" aria-labelledby="proof-h">
        <div className="wrap">
          <h2 id="proof-h">Results from our digital skills course for women in Cardiff</h2>
          <ul className="stats">
            <li><b>30</b>women took part across two groups</li>
            <li><b>100%</b>said the programme helped them</li>
            <li><b>100%</b>would recommend it to others</li>
          </ul>
          <p className="note">Her Digital Empowerment, Cardiff, May 2026. Funded by The National Lottery Community Fund.</p>
        </div>
      </section>
    </div>
  );
}
