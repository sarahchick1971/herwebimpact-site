'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/programmes', label: 'Programmes' },
  { href: '/work-with-us', label: 'Work with us' },
  { href: '/our-impact', label: 'Our impact' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDialogElement>(null);

  // The menu panel is a native <dialog>. showModal() keeps keyboard focus inside it,
  // closes it on Escape and returns focus to the Menu button afterwards.
  function openMenu() {
    panelRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    panelRef.current?.close();
  }

  // Close the menu when the visitor moves to another page.
  useEffect(() => {
    panelRef.current?.close();
  }, [pathname]);

  // Close the menu if the screen becomes wide enough to show the links in the header.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 861px)');
    const onChange = () => {
      if (wide.matches) panelRef.current?.close();
    };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  const current = (href: string) => (pathname === href ? 'page' : undefined);

  return (
    <header className="site-head on-dark">
      <div className="wrap">
        <Link href="/">
          <img src="/images/hwi-logo-reversed.svg" alt="Her Web Impact, home" />
        </Link>

        {/* Wide screens: links in the header */}
        <nav aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="cy" aria-current={current('/contact')}>
            Contact
          </Link>
        </nav>

        {/* Narrow screens: a Menu button that opens the panel below */}
        <button type="button" className="menu-btn" aria-haspopup="dialog" aria-expanded={open} onClick={openMenu}>
          Menu<span aria-hidden="true">☰</span>
        </button>
      </div>

      <dialog
        ref={panelRef}
        className="menu-panel"
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // A click on the dimmed area outside the panel closes it.
          if (event.target === panelRef.current) closeMenu();
        }}
      >
        <button type="button" className="menu-close" aria-label="Close menu" onClick={closeMenu}>
          <span aria-hidden="true">×</span>
        </button>
        <nav aria-label="Menu" style={{ display: 'contents' }}>
          <Link className="menu-link" href="/" aria-current={current('/')} onClick={closeMenu}>
            Home
          </Link>
          {links.map((link) => (
            <Link key={link.href} className="menu-link" href={link.href} aria-current={current(link.href)} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
          <Link className="menu-cta" href="/contact" aria-current={current('/contact')} onClick={closeMenu}>
            Contact
          </Link>
        </nav>
      </dialog>
    </header>
  );
}
