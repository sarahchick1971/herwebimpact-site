import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <section className="page-head on-dark">
        <div className="wrap">
          <h1 tabIndex={-1}>Page not found<span className="stop">.</span></h1>
          <p>The page you are looking for may have moved or the address may be wrong.</p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p><Link className="btn" href="/">Go to the home page</Link></p>
        </div>
      </section>
    </div>
  );
}
