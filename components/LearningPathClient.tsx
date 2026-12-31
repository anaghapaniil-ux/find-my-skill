"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { skills } from "@/lib/skills";

const emptySubscribe = () => () => {};

function readCompleted(skillId: string): number[] {
  try {
    const raw = localStorage.getItem(`completed_${skillId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredSkill(): string {
  try {
    const stored = localStorage.getItem("selectedSkill") || "";
    return skills.some((s) => s.id === stored) ? stored : "";
  } catch {
    return "";
  }
}

export function LearningPathClient() {
  const searchParams = useSearchParams();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [overrideSkill, setOverrideSkill] = useState<string | null>(null);
  const [, setRevision] = useState(0);

  const querySkill = searchParams.get("skill");
  const validQuerySkill =
    querySkill && skills.some((s) => s.id === querySkill) ? querySkill : "";

  const selectedSkill = !isClient
    ? ""
    : overrideSkill !== null
      ? overrideSkill
      : validQuerySkill || readStoredSkill();

  const completed =
    isClient && selectedSkill ? readCompleted(selectedSkill) : [];

  const handleSelectChange = (id: string) => {
    setOverrideSkill(id);
    try {
      if (id) {
        localStorage.setItem("selectedSkill", id);
      } else {
        localStorage.removeItem("selectedSkill");
      }
    } catch {
      // ignore storage errors
    }
    setRevision((r) => r + 1);
  };

  const toggleStep = (index: number, checked: boolean) => {
    if (!selectedSkill) return;
    const prev = readCompleted(selectedSkill);
    const next = checked
      ? prev.includes(index)
        ? prev
        : [...prev, index]
      : prev.filter((item) => item !== index);
    try {
      localStorage.setItem(`completed_${selectedSkill}`, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setRevision((r) => r + 1);
  };

  const activeSkill = skills.find((item) => item.id === selectedSkill);
  const percentage = activeSkill
    ? Math.round((completed.length / activeSkill.steps.length) * 100)
    : 0;

  return (
    <>
      <section className="progress-section" id="progress">
        <div className="section-heading">
          <span className="tagline">YOUR PROGRESS</span>
          <h2>Learning Path &amp; Tracker</h2>
          <p>Check off steps as you learn to track your progress automatically.</p>
        </div>

        <div className="progress-card">
          <div className="progress-top">
            <div>
              <h3 id="progressSkill">
                {activeSkill ? activeSkill.name : "No skill selected yet"}
              </h3>
              <p id="progressText">
                {activeSkill
                  ? `${completed.length} of ${activeSkill.steps.length} topics completed`
                  : "Choose a skill below to begin learning."}
              </p>
            </div>
            <div className="progress-number" id="progressPercent">
              {percentage}%
            </div>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              id="progressFill"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div id="progressTasks" className="progress-tasks">
            {!activeSkill
              ? "Your learning tasks will appear here."
              : percentage === 100
                ? "Congratulations! You completed this roadmap!"
                : "Keep learning. You are making progress!"}
          </div>
        </div>
      </section>

      <section className="roadmap-section" id="roadmap">
        <div className="section-heading">
          <span className="tagline">STEP-BY-STEP GUIDE</span>
          <h2>Skill Roadmap</h2>
          <p>
            Switch skills anytime or go back to the quiz for new
            recommendations.
          </p>
        </div>

        <div className="roadmap-selector">
          <label htmlFor="roadmapSelect">Select a skill:</label>
          <select
            id="roadmapSelect"
            value={selectedSkill}
            onChange={(e) => handleSelectChange(e.target.value)}
          >
            <option value="">Choose a skill</option>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
        </div>

        <div id="roadmapContent" className="roadmap-content">
          {!activeSkill ? (
            <p className="empty-state">
              Select a skill above to view its learning roadmap.
            </p>
          ) : (
            <>
              <div className="roadmap-header">
                <h3>{activeSkill.name} Roadmap</h3>
                <p>Follow these steps to start learning.</p>
              </div>

              {activeSkill.steps.map((step, index) => {
                const isDone = completed.includes(index);
                return (
                  <div
                    key={step}
                    className={`roadmap-step${isDone ? " completed" : ""}`}
                  >
                    <h4>
                      Step {index + 1}: {step}
                    </h4>
                    <p>Learn and practise this topic at your own pace.</p>
                    <label>
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={(e) => toggleStep(index, e.target.checked)}
                      />
                      <span>Mark as completed</span>
                    </label>
                  </div>
                );
              })}
            </>
          )}
        </div>

        <div className="page-footer-actions">
          <Link href="/find-my-skill" className="secondary-btn">
            &larr; Back to Find My Skill
          </Link>
          <Link href="/" className="secondary-btn">
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
