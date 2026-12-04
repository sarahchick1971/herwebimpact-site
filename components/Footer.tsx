import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-foot on-dark">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="foot-logo" href="/"><img src="/images/hwi-logo-reversed.svg" alt="Her Web Impact, home" /></Link>
            <p className="tagline">Technology should work for everyone.</p>
          </div>
          <nav className="follow" aria-labelledby="follow-h">
            <p id="follow-h">Follow us</p>
            <ul className="social">
              <li><a href="https://www.facebook.com/profile.php?id=61571986775664">Facebook</a></li>
              <li><a href="https://www.instagram.com/herwebimpactcic">Instagram</a></li>
              <li><a href="https://www.linkedin.com/company/her-web-impact-cic/">LinkedIn</a></li>
            </ul>
          </nav>
        </div>
        <div className="foot-bottom">
          <div className="foot-legal">
            <p>Her Web Impact CIC · Company no. 16524652 · ICO registration ZC114129 · Registered office: 37 Ninian Park Road, Cardiff, CF11 6HW</p>
            <nav aria-label="Footer">
              <Link href="/privacy">Privacy</Link>
              <Link href="/accessibility">Accessibility</Link>
              <Link href="/cookies">Cookies</Link>
            </nav>
          </div>
          <p className="credit">
            Website by{' '}
            <a href="https://herwebsolutions.com/?utm_source=herwebimpact.org.uk&utm_medium=referral&utm_campaign=website-credit">
              Her Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
