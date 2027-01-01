"use client";

import Link from "next/link";
import { useState } from "react";
import { getLearningPathUrl, skills as defaultSkills, type Skill } from "@/lib/skills";

export function SkillGrid({ initialSkills }: { initialSkills?: Skill[] }) {
  const skills = initialSkills ?? defaultSkills;
  const [query, setQuery] = useState("");

  const saveSelectedSkill = (id: string) => {
    try {
      localStorage.setItem("selectedSkill", id);
    } catch {
      // ignore storage errors
    }
  };

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? skills.filter(
        (s) =>
          s.name.toLowerCase().includes(normalized) ||
          s.code.toLowerCase().includes(normalized) ||
          s.description.toLowerCase().includes(normalized)
      )
    : skills;

  return (
    <div>
      <div className="skill-search-bar">
        <input
          type="search"
          className="skill-search-input"
          placeholder="Search skills (e.g. Web, AI, Design, Data)..."
          aria-label="Search skills"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setQuery("")}
          >
            Clear
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state-box">
          <p className="empty-state">
            No skills match &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setQuery("")}
          >
            Show all skills
          </button>
        </div>
      ) : (
        <div className="skill-grid">
          {filtered.map((skill) => (
            <div key={skill.id} className="skill-card">
              <div className="skill-card-top">
                <div className="skill-badge">{skill.code}</div>
                <span className="skill-step-count">
                  {skill.steps.length} steps
                </span>
              </div>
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
      )}
    </div>
  );
}
