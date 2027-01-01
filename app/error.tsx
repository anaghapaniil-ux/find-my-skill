"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="status-page">
      <span className="tagline">SOMETHING WENT WRONG</span>
      <h2>We couldn&apos;t load this page</h2>
      <p>
        Please try again. If the problem continues, return to the home page.
      </p>
      <div className="status-actions">
        <button type="button" className="primary-btn" onClick={() => reset()}>
          Try Again
        </button>
        <Link href="/" className="secondary-btn">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
