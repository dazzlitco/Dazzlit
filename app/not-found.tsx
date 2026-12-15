import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="container reveal is-visible">
        <p className="eyebrow light">404</p>
        <h1>This route is still<br /><em>being mapped.</em></h1>
        <p>Start with Home, About or Contact — the rest of Dazzlit is being built market by market.</p>
        <div className="hero-actions">
          <Link className="btn btn-accent" href="/">Go home ↗</Link>
          <Link className="btn btn-light-outline" href="/contact">Contact Dazzlit</Link>
        </div>
      </div>
    </main>
  );
}
