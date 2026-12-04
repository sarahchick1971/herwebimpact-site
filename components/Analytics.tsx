'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { getCookieChoice, onCookieChoiceChange } from '@/lib/cookies';
import { trackEvent } from '@/lib/track';

// Google Analytics (GA4). It sets cookies, so it only loads after the visitor accepts
// analytics cookies. Set NEXT_PUBLIC_GA_MEASUREMENT_ID (for example G-XXXXXXXXXX) on the
// host or in .env.local. Nothing loads if it is not set.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export default function Analytics() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const update = () => {
      const ok = getCookieChoice() === 'accepted';
      setAccepted(ok);
      // If a visitor changes their mind, stop Google Analytics sending anything further.
      if (GA_ID) window[`ga-disable-${GA_ID}`] = !ok;
    };
    update();
    return onCookieChoiceChange(update);
  }, []);

  // Events Google Analytics does not record by itself: taps on email and phone links,
  // and the "Register your interest" buttons.
  useEffect(() => {
    if (!accepted || !GA_ID) return;
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('mailto:')) trackEvent('contact_click', { method: 'email' });
      else if (href.startsWith('tel:')) trackEvent('contact_click', { method: 'phone' });
      else if (/^Register your interest/i.test(link.textContent ?? '')) {
        trackEvent('register_interest', { programme: (link.textContent ?? '').replace(/^Register your interest in /i, '') });
      }
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [accepted]);

  if (!accepted || !GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
