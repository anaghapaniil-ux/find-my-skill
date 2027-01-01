import type { Metadata } from "next";
import { QuizClient } from "@/components/QuizClient";
import { SkillGrid } from "@/components/SkillGrid";
import { getQuestionsFromDb, getSkillsFromDb } from "@/lib/db-data";

export const metadata: Metadata = {
  title: "Find My Skill | FindMySkill",
  description:
    "Answer 6 simple questions to get tailored skill matches and open your learning path.",
};

export default async function FindMySkillPage() {
  const [dbSkills, dbQuestions] = await Promise.all([
    getSkillsFromDb(),
    getQuestionsFromDb(),
  ]);

  return (
    <>
      <QuizClient initialSkills={dbSkills} initialQuestions={dbQuestions} />

      <section className="skills-section" id="all-skills">
        <div className="section-heading">
          <span className="tagline">OR BROWSE DIRECTLY</span>
          <h2>Jump Straight Into a Skill</h2>
          <p>Already have a skill in mind? Open its dedicated learning path.</p>
        </div>

        <SkillGrid initialSkills={dbSkills} />
      </section>
    </>
  );
}
