'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CookieChoice, getCookieChoice, onCookieChoiceChange, setCookieChoice } from '@/lib/cookies';

type Stage = 'hidden' | 'ask' | 'done';

// The banner is in the page from the start so the page does not jump when it appears.
// For visitors who have already chosen, the early script in app/layout.tsx adds the
// "cookie-chosen" class and app/globals.css hides the question.

export default function CookieBanner() {
  const [stage, setStage] = useState<Stage>('ask');
  const [message, setMessage] = useState('');
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Covers the rare case where storage could not be read by the early script.
    if (getCookieChoice()) setStage((s) => (s === 'ask' ? 'hidden' : s));
    // If the choice is saved on the Cookies page, the banner is no longer needed.
    return onCookieChoiceChange(() => setStage((s) => (s === 'ask' ? 'hidden' : s)));
  }, []);

  // Move focus to the confirmation so screen reader and keyboard users know what happened.
  useEffect(() => {
    if (stage === 'done') doneRef.current?.focus();
  }, [stage]);

  function choose(choice: CookieChoice) {
    setMessage(choice === 'accepted' ? 'You have accepted analytics cookies.' : 'You have rejected analytics cookies.');
    setStage('done');
    setCookieChoice(choice);
  }

  function hide() {
    setStage('hidden');
    const heading = document.querySelector<HTMLElement>('main h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  if (stage === 'hidden') return null;

  return (
    <section className={stage === 'ask' ? 'cookie cookie-ask' : 'cookie'} id="cookie-banner" aria-label="Cookies on Her Web Impact">
      <div className="wrap">
        {stage === 'ask' ? (
          <div id="cookie-ask">
            <h2>Cookies on Her Web Impact</h2>
            <p>
              We use some essential cookies to make this website work. We would also like to use analytics cookies to
              see how people use the site so we can improve it. We only use them if you say yes.
            </p>
            <div className="cookie-btns">
              <button type="button" className="btn" onClick={() => choose('accepted')}>Accept analytics cookies</button>
              <button type="button" className="btn" onClick={() => choose('rejected')}>Reject analytics cookies</button>
              <Link href="/cookies">View cookies</Link>
            </div>
          </div>
        ) : (
          <div id="cookie-done" role="status" tabIndex={-1} ref={doneRef}>
            <p>
              {message} You can <Link href="/cookies">change your cookie settings</Link> at any time.
            </p>
            <div className="cookie-btns">
              <button type="button" className="btn" onClick={hide}>Hide this message</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
