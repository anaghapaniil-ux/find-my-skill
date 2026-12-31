import type { Metadata } from "next";
import { QuizClient } from "@/components/QuizClient";
import { SkillGrid } from "@/components/SkillGrid";

export const metadata: Metadata = {
  title: "Find My Skill | FindMySkill",
  description:
    "Answer 6 simple questions to get tailored skill matches and open your learning path.",
};

export default function FindMySkillPage() {
  return (
    <>
      <QuizClient />

      <section className="skills-section" id="all-skills">
        <div className="section-heading">
          <span className="tagline">OR BROWSE DIRECTLY</span>
          <h2>Jump Straight Into a Skill</h2>
          <p>Already have a skill in mind? Open its dedicated learning path.</p>
        </div>

        <SkillGrid />
      </section>
    </>
  );
}
