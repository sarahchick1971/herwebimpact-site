import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  "title": {
    "absolute": "About Her Web Impact CIC | Women-led tech in Cardiff and South Wales"
  },
  "description": "Her Web Impact is a women-led Community Interest Company founded in Cardiff. Read our story, meet the founders and see the principles behind our work.",
  "alternates": {
    "canonical": "/about"
  },
  "openGraph": {
    ...sharedOpenGraph,
    "title": "About Her Web Impact CIC | Women-led tech in Cardiff and South Wales",
    "description": "Her Web Impact is a women-led Community Interest Company founded in Cardiff. Read our story, meet the founders and see the principles behind our work.",
    "url": "/about"
  }
};

export default function AboutPage() {
  return (
    <div data-page="about">
      <section className="page-head on-dark"><div className="wrap"><h1 tabIndex={-1}>About Her Web Impact<span className="stop">.</span></h1><p>A women-led Community Interest Company in Cardiff, working for digital inclusion across South Wales.</p></div></section>
      <div style={{background: "#111827"}}><svg className="edge" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 80 Q600 -70 1200 80 V90 H0 Z" fill="#fff"/></svg></div>

      <section className="sec"><div className="wrap"><h2>Founded on the belief that everyone deserves a place in the digital world</h2>
        <p>Her Web Impact was founded in Cardiff after seeing, first-hand, how digital barriers shut people out of vital services: housing, healthcare, education and employment. For women navigating these systems in a second or third language, the barriers are even higher.</p>
        <p>We started small: listening sessions, kitchen table workshops, conversations with women who had never been asked what they needed from technology. What we heard shaped everything, from the tools we build to the way we run our programmes.</p>
        <p>Today, Her Web Impact CIC works with women, local charities and community organisations across South Wales to co-design digital tools that serve the people who use them.</p>
      </div></section>
      <section className="sec mist"><div className="wrap"><h2>Our founders</h2><div className="cols">
        <div className="person"><img className="photo" src="/images/sarah-chick.jpg" alt="Sarah Chick smiling, wearing sunglasses" width={600} height={600} /><h3 style={{marginTop: "20px"}}>Sarah Chick</h3><p>Co-Founder and Director</p><p>Sarah spent more than 20 years in the NHS as a sonographer before retraining as a software engineer through Code First Girls. She has worked in fintech, specialises in web accessibility and has co-founded community groups supporting refugees. Sarah leads on safeguarding at Her Web Impact.</p></div>
        <div className="person"><img className="photo" src="/images/amira-ibrahim.jpg" alt="Amira Ibrahim smiling, wearing a black hijab" width={600} height={692} /><h3 style={{marginTop: "20px"}}>Amira Ibrahim</h3><p>Co-Founder and Director</p><p>Amira holds degrees in Diagnostic Radiography and Early Years Education, and a Level 5 Diploma in Education and Training. She has worked in schools, including with children who have additional learning needs, and retrained in technology through Code First Girls. She also works as a project manager for a charity.</p></div>
      </div></div></section>
      <section className="sec"><div className="wrap"><h2>Our principles</h2><div className="cols">
        <div><h3>Accessible by Default</h3><p>We design for the broadest possible range of people, from the very start.</p></div>
        <div><h3>Community First</h3><p>The people who will use a tool are the best people to help design it. No decisions about communities, without communities.</p></div>
        <div><h3>Open & Transparent</h3><p>We share our work openly, support open-source solutions, and are honest about what we can and cannot do.</p></div>
        <div><h3>Inclusion as Standard</h3><p>Digital inclusion is a right, and we build our programmes around that conviction.</p></div>
      </div></div></section>
    </div>
  );
}
