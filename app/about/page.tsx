import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | FindMySkill",
  description:
    "Learn about FindMySkill, a student-focused skill discovery platform.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-section">
        <span className="tagline">ABOUT US</span>
        <h1>Everyone Has a Skill to Discover.</h1>
        <p>
          FindMySkill is a student-focused skill discovery platform designed to
          help beginners explore their interests, discover new learning
          opportunities and take their first steps towards personal and
          professional growth.
        </p>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <span className="tagline">HOW IT WORKS</span>
          <h2>Three Simple Steps</h2>
          <p>Go from curious beginner to confident learner.</p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-icon">01</div>
            <h3>Take a Quiz</h3>
            <p>Answer 6 quick questions about your interests and goals.</p>
          </div>
          <div className="step">
            <div className="step-icon">02</div>
            <h3>Discover Skills</h3>
            <p>Get your top 3 skill matches tailored to your answers.</p>
          </div>
          <div className="step">
            <div className="step-icon">03</div>
            <h3>Track Progress</h3>
            <p>Follow a step-by-step roadmap and check off milestones.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start?</h2>
        <p>Discover what you can learn today.</p>
        <div className="status-actions">
          <Link href="/find-my-skill" className="primary-btn">
            Find My Skill &rarr;
          </Link>
          <Link href="/explore-skills" className="secondary-btn">
            Explore Skills
          </Link>
        </div>
      </section>
    </>
  );
}
