'use client';

import { useEffect } from 'react';

// Links with a data-jump attribute scroll to a heading on the same page and move focus to it,
// so keyboard and screen reader users land in the right place.
export default function JumpLinks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[data-jump]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('data-jump') ?? '');
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ block: 'start' });
      target.focus({ preventScroll: true });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
