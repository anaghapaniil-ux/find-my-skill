import Link from "next/link";

export default function NotFound() {
  return (
    <section className="status-page">
      <span className="tagline">404 NOT FOUND</span>
      <h2>This page doesn&apos;t exist</h2>
      <p>
        The link may be outdated or mistyped. Head back home to continue
        exploring skills.
      </p>
      <div className="status-actions">
        <Link href="/" className="primary-btn">
          Back to Home
        </Link>
        <Link href="/find-my-skill" className="secondary-btn">
          Find My Skill
        </Link>
      </div>
    </section>
  );
}
