"use client";

import Link from "next/link";

export default function FindMySkillError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="status-page">
      <span className="tagline">QUIZ ERROR</span>
      <h2>Couldn&apos;t load the skill quiz</h2>
      <p>Try reloading the quiz or browse skills from the home page.</p>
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
