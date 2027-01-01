import type { Metadata } from "next";
import Link from "next/link";
import { SkillGrid } from "@/components/SkillGrid";
import { getSkillsFromDb } from "@/lib/db-data";

export const metadata: Metadata = {
  title: "Explore Skills | FindMySkill",
  description:
    "Browse all available skills and open a step-by-step learning roadmap.",
};

export default async function ExploreSkillsPage() {
  const dbSkills = await getSkillsFromDb();
  return (
    <section className="skills-section">
      <div className="section-heading">
        <span className="tagline">EXPLORE YOUR POSSIBILITIES</span>
        <h1>Explore Different Skills</h1>
        <p>There is always something new to learn.</p>
      </div>

      <SkillGrid initialSkills={dbSkills} />

      <div className="page-footer-actions" style={{ justifyContent: "center" }}>
        <Link href="/find-my-skill" className="primary-btn">
          Not sure? Take the Quiz &rarr;
        </Link>
        <Link href="/" className="secondary-btn">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
