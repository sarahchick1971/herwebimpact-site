import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import Link from 'next/link';
import ReportContents from '@/components/ReportContents';
import LargerTextButton from '@/components/LargerTextButton';

export const metadata: Metadata = {
  "title": {
    "absolute": "Her Digital Empowerment Cardiff: evaluation report | Her Web Impact"
  },
  "description": "A plain-English report on Her Digital Empowerment Cardiff, a free digital skills course for refugee and migrant women. What we did and what changed.",
  "alternates": {
    "canonical": "/her-digital-empowerment-report"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Her Digital Empowerment Cardiff: evaluation report | Her Web Impact",
    "description": "A plain-English report on Her Digital Empowerment Cardiff, a free digital skills course for refugee and migrant women. What we did and what changed.",
    "url": "/her-digital-empowerment-report"
  }
};

export default function ReportPage() {
  return (
    <div data-page="report">
      <section className="page-head on-dark"><div className="wrap"><p className="kicker" style={{color: "var(--brand)"}}>Evaluation report</p><h1 tabIndex={-1}>Her Digital Empowerment Cardiff<span className="stop">.</span></h1><p>What we did, what changed and what we learned. Written in plain English.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>
      <article className="report">
      <div className="report-body">
      <section className="sec" style={{paddingBottom: "24px"}}><div className="wrap narrow">
        <div className="tools" role="group" aria-label="Reading options">
          <LargerTextButton />
          <Link className="btn ghost" href="/our-impact">Back to Our impact</Link>
        </div>
        <div className="report-intro">
        <div className="brief">
          <h2 id="r-brief">The report in brief</h2>
          <ul>
            <li>We ran a free digital skills course for <strong>30 refugee and migrant women</strong> in Cardiff.</li>
            <li><strong>All 30 women</strong> said the course helped them.</li>
            <li><strong>25 of the 30 women</strong> (83%) said it helped them “a lot”.</li>
            <li>Confidence grew most with computers, the internet and email.</li>
            <li>The course was paid for by <strong>The National Lottery Community Fund</strong>.</li>
          </ul>
        </div>
        </div>
      </div></section>
      <div className="toc-rail"><div className="wrap">
        <nav aria-label="In this report" className="toc"><h2>In this report</h2><ol>
          <li><a href="#r-why" data-jump="r-why">Why we ran this course</a></li>
          <li><a href="#r-did" data-jump="r-did">What we did</a></li>
          <li><a href="#r-changed" data-jump="r-changed">What changed</a></li>
          <li><a href="#r-said" data-jump="r-said">What the women said</a></li>
          <li><a href="#r-learned" data-jump="r-learned">What we learned</a></li>
          <li><a href="#r-next" data-jump="r-next">What happens next</a></li>
          <li><a href="#r-thanks" data-jump="r-thanks">Thank you</a></li>
        </ol></nav>
      <ReportContents />
      </div></div>

      <section className="sec rsec"><div className="wrap narrow">
        <h2 id="r-why" tabIndex={-1}>1. Why we ran this course</h2>
        <p>Many refugee and migrant women find it hard to use digital services.</p>
        <p>Most of the women we met had a smartphone. But many:</p>
        <ul>
          <li>did not feel confident using technology</li>
          <li>did not have a laptop they could use</li>
          <li>asked family or friends to do online tasks for them, such as sending an email</li>
        </ul>
        <p>Language was also a barrier. There were not many courses for complete beginners.</p>
      </div></section>

      <section className="sec rsec mist"><div className="wrap narrow">
        <h2 id="r-did" tabIndex={-1}>2. What we did</h2>
        <p>We ran a course called Her Digital Empowerment Cardiff. It was free to join.</p>
        <p>The sessions were face to face. Each woman had one-to-one help when she needed it.</p>
        <h3>Where and when</h3>
        <p>The course ran in Cardiff in May 2026, with two groups. We worked with South Riverside Community Development Centre and Women Connect First.</p>
        <h3>What the women learned</h3>
        <ul>
          <li>How to use a computer</li>
          <li>How to use the internet</li>
          <li>How to send and read email</li>
          <li>How to stay safe online</li>
          <li>How to make designs with Canva</li>
          <li>How to use Artificial Intelligence (AI) with ChatGPT</li>
        </ul>
      </div></section>

      <section className="sec rsec"><div className="wrap narrow">
        <h2 id="r-changed" tabIndex={-1}>3. What changed</h2>
        <p>At the end of the course, all 30 women filled in a survey.</p>
        <ul className="bignums">
          <li><b>30 of 30</b>women said the course helped them</li>
          <li><b>25 of 30</b>women said it helped them “a lot”</li>
        </ul>
        <p>The women felt more confident in every skill we taught. The biggest changes were with computers, the internet and email.</p>
        <p>For most of the women, this was the first time they had used AI.</p>
        <p>Many women asked us for a more advanced course afterwards.</p>
      </div></section>

      <section className="sec rsec mist"><div className="wrap narrow">
        <h2 id="r-said" tabIndex={-1}>4. What the women said</h2>
        <blockquote className="quote"><p>“I used to be afraid of using computers but now I’m not anymore.”</p><footer>Programme participant</footer></blockquote>
        <blockquote className="quote"><p>“Now I know how to use AI which I couldn’t do before.”</p><footer>Programme participant</footer></blockquote>
        <blockquote className="quote"><p>“I can make my CV now. I know how to use the internet, send emails and add attachments.”</p><footer>Programme participant</footer></blockquote>
      </div></section>

      <section className="sec rsec"><div className="wrap narrow">
        <h2 id="r-learned" tabIndex={-1}>5. What we learned</h2>
        <ul className="spaced">
          <li><strong>Trusted partners matter.</strong> Working with Women Connect First helped women feel safe to join.</li>
          <li><strong>Face to face works best.</strong> Being in the room together made it easier to learn.</li>
          <li><strong>Listening changes the course.</strong> We asked for feedback as we went, and the women helped shape the sessions.</li>
          <li><strong>Devices are a barrier.</strong> Not everyone has a laptop to practise on.</li>
          <li><strong>Hands-on help is needed.</strong> One-to-one support made a big difference.</li>
          <li><strong>Online safety is important.</strong> Women wanted to know more about staying safe.</li>
        </ul>
      </div></section>

      <section className="sec rsec mist"><div className="wrap narrow">
        <h2 id="r-next" tabIndex={-1}>6. What happens next</h2>
        <p>We will use what we learned to plan our future courses.</p>
        <p>We will share these findings with our community partners.</p>
        <p>We are planning a follow-on course called Get Job-Ready Online. <Link href="/contact">Contact us to hear when dates are announced</Link>.</p>
      </div></section>

      <section className="sec rsec"><div className="wrap narrow">
        <h2 id="r-thanks" tabIndex={-1}>7. Thank you</h2>
        <p>This course was funded with £19,500 from The National Lottery Community Fund, through Awards for All Wales.</p>
        <p>Thank you to National Lottery players, to our partners and volunteers, and to every woman who took part.</p>
        <h3>Need this report another way?</h3>
        <p>We can send this report in large print, as a Word document or in another format. Email <a href="mailto:hello@herwebimpact.org.uk">hello@herwebimpact.org.uk</a> or call <a href="tel:+447482501775">07482 501 775</a>.</p>
      </div></section>
      </div>
      </article>
    </div>
  );
}
