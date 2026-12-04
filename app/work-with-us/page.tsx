import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import Link from 'next/link';

export const metadata: Metadata = {
  "title": {
    "absolute": "Work with Her Web Impact | Digital inclusion in South Wales"
  },
  "description": "Host a free digital skills course for women, run a co-design project, fund our work or volunteer with Her Web Impact in South Wales.",
  "alternates": {
    "canonical": "/work-with-us"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Work with Her Web Impact | Digital inclusion in South Wales",
    "description": "Host a free digital skills course for women, run a co-design project, fund our work or volunteer with Her Web Impact in South Wales.",
    "url": "/work-with-us"
  }
};

export default function WorkWithUsPage() {
  return (
    <div data-page="work">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Work with us<span className="stop">.</span></h1><p>For community organisations, funders and volunteers in South Wales.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="sec"><div className="wrap ways">
        <article className="way"><h2>Host a digital skills course</h2>
          <p>Partner with us to bring digital skills workshops to your organisation. We plan and teach the sessions with you, for the women you already work with.</p>
          <p>Our courses are free for the women who take part.</p>
          <p><Link href="/programmes">See the courses we have delivered</Link></p></article>
        <article className="way"><h2>Run a co-design project</h2>
          <p>We run co-design sessions that bring together community members, local organisations and digital experts, so the tools that get built are shaped by the people who will use them.</p>
          <p><Link href="/programmes">Read about community co-design</Link></p></article>
        <article className="way"><h2>Fund our work</h2>
          <p>Our first course was funded by The National Lottery Community Fund. If you fund digital inclusion or work with women in South Wales, we would like to talk.</p>
          <p><Link href="/our-impact">See the difference our first course made</Link></p></article>
        <article className="way"><h2>Volunteer with us</h2>
          <p>Volunteer at a session or become a digital skills mentor. You do not need to be a technology expert, just patient and happy to help.</p>
          <p><Link href="/about">Find out who we are</Link></p></article>
      </div></section>

      <section className="sec mist"><div className="wrap"><h2>Tell us what you have in mind</h2><p className="lede" style={{maxWidth: "36em"}}>Send us a message or call 07482 501 775. We are happy to start with a conversation.</p><p><Link className="btn" href="/contact">Contact Her Web Impact</Link></p></div></section>
    </div>
  );
}
