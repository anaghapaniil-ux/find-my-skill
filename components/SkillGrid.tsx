"use client";

import Link from "next/link";
import { getLearningPathUrl, skills } from "@/lib/skills";

export function SkillGrid() {
  const saveSelectedSkill = (id: string) => {
    try {
      localStorage.setItem("selectedSkill", id);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="skill-grid">
      {skills.map((skill) => (
        <div key={skill.id} className="skill-card">
          <div className="skill-badge">{skill.code}</div>
          <h3>{skill.name}</h3>
          <p>{skill.description}</p>
          <Link
            className="skill-link-btn"
            href={getLearningPathUrl(skill.id)}
            onClick={() => saveSelectedSkill(skill.id)}
          >
            Open Learning Path &rarr;
          </Link>
        </div>
      ))}
    </div>
  );
}
