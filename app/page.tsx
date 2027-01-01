import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SkillGrid } from "@/components/SkillGrid";
import { getSkillsFromDb } from "@/lib/db-data";

function renderLetters(text: string, accent = false) {
  return text.split(" ").map((word, wIdx, arr) => (
    <span key={`${word}-${wIdx}`} className="hero-word-wrap">
      {word.split("").map((char, cIdx) => (
        <span
          key={`${char}-${cIdx}`}
          className={`hero-letter${accent ? " hero-letter-accent" : ""}`}
        >
          {char}
        </span>
      ))}
      {wIdx < arr.length - 1 ? " " : null}
    </span>
  ));
}

export default async function Home() {
  const dbSkills = await getSkillsFromDb();
  return (
    <>
      {/* HOME */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tagline">YOUR JOURNEY STARTS HERE</span>
          <h1>
            {renderLetters("Discover Your Skills.")}
            <br />
            {renderLetters("Build Your Future.", true)}
          </h1>
          <p>
            Not sure what skill to learn? Explore your interests, discover your
            strengths and find a learning path that matches your goals.
          </p>
          <Link href="/find-my-skill" className="primary-btn">
            Discover My Skills &rarr;
          </Link>
          <div className="hero-note">Explore. Learn. Grow.</div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle">FMS</div>
          <div className="visual-card card-one">Discover your potential</div>
          <div className="visual-card card-two">Find your direction</div>
          <div className="visual-card card-three">Start learning</div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <ScrollReveal>
          <div className="section-heading">
            <span className="tagline">SIMPLE STEPS</span>
            <h2>How FindMySkill Works</h2>
            <p>
              Your journey to discovering new skills starts with three steps.
            </p>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-icon">01</div>
              <h3>01. Take a Quiz</h3>
              <p>
                Answer simple questions about your interests and preferences.
              </p>
            </div>
            <div className="step">
              <div className="step-icon">02</div>
              <h3>02. Discover Skills</h3>
              <p>Explore skill suggestions based on your answers.</p>
            </div>
            <div className="step">
              <div className="step-icon">03</div>
              <h3>03. Start Learning</h3>
              <p>Follow a learning roadmap and track your progress.</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SKILL EXPLORER */}
      <section className="skills-section" id="skills">
        <ScrollReveal>
          <div className="section-heading">
            <span className="tagline">EXPLORE YOUR POSSIBILITIES</span>
            <h2>Explore Different Skills</h2>
            <p>There is always something new to learn.</p>
          </div>

          <SkillGrid initialSkills={dbSkills} />
        </ScrollReveal>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <ScrollReveal>
          <span className="tagline">ABOUT US</span>
          <h2>Everyone Has a Skill to Discover.</h2>
          <p>
            FindMySkill is a student-focused skill discovery platform designed
            to help beginners explore their interests, discover new learning
            opportunities and take their first steps towards personal and
            professional growth.
          </p>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <ScrollReveal>
          <h2>Your Future Starts With One Step.</h2>
          <p>Discover what you can learn today.</p>
          <Link href="/find-my-skill" className="primary-btn">
            Find My Skill &rarr;
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}
