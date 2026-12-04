import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import Link from 'next/link';

export const metadata: Metadata = {
  "title": {
    "absolute": "Our impact: digital inclusion results in Cardiff | Her Web Impact"
  },
  "description": "What changed for the women who took Her Digital Empowerment, our free digital skills course in Cardiff. Read the results and what participants said.",
  "alternates": {
    "canonical": "/our-impact"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Our impact: digital inclusion results in Cardiff | Her Web Impact",
    "description": "What changed for the women who took Her Digital Empowerment, our free digital skills course in Cardiff. Read the results and what participants said.",
    "url": "/our-impact"
  }
};

export default function OurImpactPage() {
  return (
    <div data-page="impact">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Our impact<span className="stop">.</span></h1><p>What changed for the women who took our digital skills course in Cardiff, in numbers and in their own words.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="sec"><div className="wrap">
        <h2>Her Digital Empowerment: digital skills for women in Cardiff</h2>
        <ul className="stats" style={{marginBottom: "24px"}}>
          <li><b style={{color: "var(--strong)"}}>30</b>women took part across two groups</li>
          <li><b style={{color: "var(--strong)"}}>100%</b>said the programme helped them</li>
          <li><b style={{color: "var(--strong)"}}>100%</b>would recommend it to others</li>
        </ul>
        <p>Two groups, 13 to 27 May 2026, at <a href="https://www.srcdc.org.uk/">South Riverside Community Development Centre</a> and <a href="https://www.womenconnectfirst.org.uk/">Women Connect First</a>, Cardiff. Funded by <a href="https://www.tnlcommunityfund.org.uk/">The National Lottery Community Fund</a> through Awards for All Wales.</p>
        <p>Her Digital Empowerment was a free, face-to-face digital skills course for refugee and migrant women in Cardiff. The women learned to use computers, the internet and email, stay safe online and design with Canva. Most of them used AI for the first time.</p>
        <p>By the end of the course they felt more confident in every skill we taught, most of all with computers, the internet and email.</p>
      </div></section>
      <section className="sec mist"><div className="wrap"><h2>What our participants say</h2><div className="cols">
        <blockquote className="quote"><p>“I used to be afraid of using computers but now I’m not anymore.”</p><footer>Programme participant, Cardiff, May 2026</footer></blockquote>
        <blockquote className="quote"><p>“Now I know how to use AI which I couldn’t do before.”</p><footer>Programme participant, Cardiff, May 2026</footer></blockquote>
        <blockquote className="quote"><p>“I can make my CV now. I know how to use the internet, send emails and add attachments.”</p><footer>Programme participant, Cardiff, May 2026</footer></blockquote>
      </div></div></section>
      <section className="sec"><div className="wrap"><h2>Read the full report</h2><p>Our evaluation report is written in plain English and works with screen readers.</p><p><Link className="btn" href="/her-digital-empowerment-report">Read the Her Digital Empowerment report</Link></p></div></section>
    </div>
  );
}
