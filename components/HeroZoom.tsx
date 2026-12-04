'use client';

import { useEffect } from 'react';

// Home page only. As the visitor scrolls, the violet full stop in the heading grows until it
// fills the screen. It is switched off when the visitor's device asks for reduced motion.
// It works on the elements with the ids "top", "stop" and "window" in app/page.tsx.
export default function HeroZoom() {
  useEffect(() => {
    const hero = document.getElementById('top');
    const stop = document.getElementById('stop');
    const win = document.getElementById('window');
    if (!hero || !stop || !win) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    let on = false;
    let ticking = false;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (t: number) => t * t * (3 - 2 * t);

    function draw() {
      ticking = false;
      if (!on || !hero || !stop || !win) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const total = hero.offsetHeight - vh;
      const p = clamp(-hero.getBoundingClientRect().top / total);
      const r = stop.getBoundingClientRect();
      const fs = parseFloat(getComputedStyle(stop).fontSize);
      const r0 = fs * 0.075;
      const x0 = r.left + r.width / 2;
      const y0 = r.bottom - fs * 0.25;
      const grow = ease(clamp(p / 0.9));
      const radius = r0 + (Math.hypot(vw, vh) - r0) * Math.pow(grow, 2.6);
      win.style.clipPath = `circle(${radius.toFixed(1)}px at ${x0.toFixed(1)}px ${y0.toFixed(1)}px)`;
      win.style.visibility = p <= 0 ? 'hidden' : 'visible';
      stop.style.visibility = p <= 0 ? 'visible' : 'hidden';
    }

    function request() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(draw);
      }
    }

    function set() {
      on = !mq.matches;
      root.classList.toggle('zoom', on);
      if (!on) {
        win?.removeAttribute('style');
        stop?.removeAttribute('style');
      } else {
        request();
      }
    }

    set();
    mq.addEventListener('change', set);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    document.fonts?.ready.then(request);

    // Tidy up when the visitor moves to another page.
    return () => {
      on = false;
      mq.removeEventListener('change', set);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  return null;
}
