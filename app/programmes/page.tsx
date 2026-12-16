import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';
import Link from 'next/link';

export const metadata: Metadata = {
  "title": {
    "absolute": "Free digital skills courses in Cardiff | Her Web Impact"
  },
  "description": "Free digital skills courses, workshops, one-to-one support and monthly drop-ins for women in Cardiff. Run by Her Web Impact CIC.",
  "alternates": {
    "canonical": "/programmes"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "Free digital skills courses in Cardiff | Her Web Impact",
    "description": "Free digital skills courses, workshops, one-to-one support and monthly drop-ins for women in Cardiff. Run by Her Web Impact CIC.",
    "url": "/programmes"
  }
};

export default function ProgrammesPage() {
  return (
    <div data-page="programmes">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>Digital skills programmes<span className="stop">.</span></h1><p>Free digital skills courses, workshops, one-to-one support and drop-ins in Cardiff, designed with the people who take part.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

        <nav className="jump" aria-label="On this page"><div className="wrap">
        <p id="jump-h">On this page</p>
        <ul>
          <li><a href="#coming-next" data-jump="coming-next">Coming next</a></li>
          <li><a href="#delivered" data-jump="delivered">What we have delivered</a></li>
          <li><a href="#co-design" data-jump="co-design">Community co-design</a></li>
          <li><a href="#questions" data-jump="questions">Common questions</a></li>
          <li><a href="#partner" data-jump="partner">Work with us</a></li>
        </ul>
      </div></nav>

      <div style={{background: "#fff"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#AE72F8"/></svg></div>
      <section className="sec band-brand on-brand" aria-labelledby="coming-next"><div className="wrap rows">
        <div><p className="kicker">Join us</p><h2 className="big" id="coming-next" tabIndex={-1}>Coming next</h2><p className="lede">Programmes we are planning now. Get in touch to be the first to hear when dates are announced.</p></div>
        <article className="prog"><div className="meta"><p className="tag soon">Coming soon</p><h3 className="pt">Get Job-Ready Online</h3></div>
          <div className="txt"><p>Digital skills for work. A free five-day course for women from underrepresented communities who want to use digital skills to find work.</p><p>Over the week you will:</p><ul><li>work with Google and Microsoft tools and keep your accounts safe</li><li>search for jobs online and keep track of the ones you find</li><li>write a CV and cover letter matched to a real job, with help from AI</li><li>design a CV and a one-page portfolio in Canva, and build a LinkedIn profile</li><li>practise for interviews and send a real job application</li></ul><p>You will leave with a CV, a LinkedIn profile, at least one application sent and a certificate.</p><p><strong>Who it is for:</strong> women in and around Cardiff who are looking for work. You need some basic computer or phone skills, and we will support you with the rest.</p>
            <dl className="facts"><dt>When</dt><dd>Monday 11 to Friday 15 January 2027, 11am to 1:30pm each day</dd><dt>Where</dt><dd>IT room, South Riverside Community Development Centre, Brunel Street, Cardiff</dd><dt>Cost</dt><dd>Free, with tea and coffee</dd><dt>Book by</dt><dd>Friday 8 January 2027</dd></dl>
            <p style={{marginTop: 24}}><Link className="btn" href="/contact">Register your interest in Get Job-Ready Online</Link></p>
            {/* GWR credit. Their brand rules: black logo on white, never recoloured, stretched or placed on a photo;
                at least 30px high; clear space around it equal to the height of the letter R. Do not show the grant amount. */}
            <div className="supporter"><p>Supported by</p><img src="/images/gwr-logo.png" alt="GWR, Great Western Railway" width={613} height={224} /></div></div></article>
        <article className="prog"><div className="meta"><p className="tag soon">Coming soon</p><h3 className="pt">Their Future, Their Identity</h3></div>
          <div className="txt"><p>A programme helping expectant parents protect their child’s online privacy and digital identity from day one.</p><p>Dates and venue to be confirmed.</p><p><Link className="btn" href="/contact">Register your interest in Their Future, Their Identity</Link></p></div></article>
      </div></section>
      <div style={{background: "#AE72F8"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="sec" aria-labelledby="delivered"><div className="wrap rows">
        <div><p className="kicker">Our track record</p><h2 className="big" id="delivered" tabIndex={-1}>What we have delivered</h2><p className="lede">Courses, workshops and support we have already run in Cardiff.</p></div>
        <article className="prog"><div className="meta"><p className="tag done">Completed</p><h3 className="pt">Her Digital Empowerment</h3></div>
          <div className="txt"><p>Our digital skills course for women in Cardiff covers everything from email and smartphones to online safety and using public services online, all in a safe, welcoming space.</p><p>Two groups took part between 13 and 27 May 2026, at South Riverside Community Development Centre and Women Connect First. The course was funded by The National Lottery Community Fund through Awards for All Wales.</p><p><Link href="/our-impact">Read the results and what participants said</Link></p></div></article>
        <article className="prog"><div className="meta"><p className="tag done">Completed</p><h3 className="pt">Basic digital skills workshops</h3></div>
          <div className="txt"><p>Group workshops for women who are new to computers, covering the basics of using a computer with confidence.</p><p>A friendly first step into technology, learning alongside other women.</p></div></article>
        <article className="prog"><div className="meta"><p className="tag done">Completed</p><h3 className="pt">One-to-one digital support</h3></div>
          <div className="txt"><p>One-to-one sessions giving women individual help with their own digital skills, at their own pace.</p><p>Each woman chose what she wanted to work on.</p></div></article>
        <article className="prog"><div className="meta"><p className="tag done">Completed</p><h3 className="pt">Monthly digital drop-ins</h3></div>
          <div className="txt"><p>Monthly drop-in sessions where women could bring a phone, laptop or question and get help on the spot.</p><p>A relaxed space for women to get help when they needed it.</p></div></article>
      </div></section>

      <div style={{background: "#fff"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#F3F4F6"/></svg></div>
      <section className="sec mist" aria-labelledby="co-design"><div className="wrap split">
        <div><p className="kicker">For organisations</p><h2 className="big" id="co-design" tabIndex={-1}>Community co-design</h2></div>
        <div><p className="lede">We run co-design sessions that bring together community members, local organisations and digital experts, so the tools that get built are shaped by the people who will use them.</p>
          <p>Our focus is access to housing, healthcare and support services, where a lack of digital confidence creates the greatest barriers.</p>
          <p><Link className="btn" href="/contact">Ask about a co-design project</Link></p></div>
      </div></section>
      <div style={{background: "#F3F4F6"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="sec" aria-labelledby="questions"><div className="wrap split">
        <div><p className="kicker">Before you join</p><h2 className="big" id="questions" tabIndex={-1}>Common questions</h2><p>Select a question to see the answer.</p></div>
        <div className="faq">
          <details><summary>Who are the courses for?</summary><p>Women in Cardiff who want to feel more confident using computers, smartphones and the internet. No experience is needed.</p></details>
          <details><summary>What will I learn?</summary><p>Email, using a smartphone, staying safe online and using public services online. Past participants also learned to write a CV and add attachments to emails.</p></details>
          <details><summary>How much does it cost?</summary><p>Nothing. Our courses are free to attend.</p></details>
          <details><summary>Where do the sessions take place?</summary><p>Our first course ran at South Riverside Community Development Centre and Women Connect First in Cardiff. We choose venues close to Cardiff city centre.</p></details>
        </div>
      </div></section>

      <section className="sec" style={{paddingTop: "0"}} aria-labelledby="partner"><div className="wrap"><div className="cta on-dark">
        <div><p className="kicker">For community organisations, charities, funders and public bodies</p><h2 className="big" id="partner" tabIndex={-1}>Bring a digital skills course to your organisation</h2><p className="lede">We work with partners across South Wales.</p></div>
        <p><Link className="btn light" href="/contact">Talk to us about a partnership</Link></p>
      </div></div></section>
    </div>
  );
}
