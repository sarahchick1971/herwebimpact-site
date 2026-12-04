'use client';

import { useEffect } from 'react';

// Marks the "In this report" link for the section being read, so people can see where
// they are as the contents box follows them down the page. Screen readers announce the
// marked link as "current location".
export default function ReportContents() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a[data-jump]'));
    const headings = links
      .map((link) => document.getElementById(link.getAttribute('data-jump') ?? ''))
      .filter((heading): heading is HTMLElement => heading !== null);

    let frame = 0;
    function update() {
      frame = 0;
      // The current section is the last one whose heading has passed a third of the way up the screen.
      const line = window.innerHeight / 3;
      let current = -1;
      headings.forEach((heading, i) => {
        if (heading.getBoundingClientRect().top <= line) current = i;
      });
      links.forEach((link, i) => {
        if (i === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
