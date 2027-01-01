"use client";

import Link from "next/link";

export default function LearningPathError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="status-page">
      <span className="tagline">ROADMAP ERROR</span>
      <h2>Couldn&apos;t load your learning path</h2>
      <p>Try again or pick a new skill from the quiz.</p>
      <div className="status-actions">
        <button type="button" className="primary-btn" onClick={() => reset()}>
          Try Again
        </button>
        <Link href="/find-my-skill" className="secondary-btn">
          Back to Quiz
        </Link>
      </div>
    </section>
  );
}
