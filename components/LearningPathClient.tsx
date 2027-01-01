"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";
import { Toast } from "@/components/Toast";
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
  const [toast, setToast] = useState<{
    message: string;
    undoData?: { skillId: string; steps: number[] };
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (
    message: string,
    undoData?: { skillId: string; steps: number[] }
  ) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, undoData });
    timerRef.current = setTimeout(() => setToast(null), 3500);
  };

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
    const skillObj = skills.find((s) => s.id === selectedSkill);
    if (skillObj && checked && next.length === skillObj.steps.length) {
      showToast(`Completed ${skillObj.name}!`);
    } else if (checked) {
      showToast("Progress saved.");
    }
  };

  const resetProgress = () => {
    const active = skills.find((s) => s.id === selectedSkill);
    if (!active || completed.length === 0) return;
    const confirmed = window.confirm(
      `Reset all completed steps for "${active.name}"?`
    );
    if (!confirmed) return;

    const backup = [...completed];
    try {
      localStorage.removeItem(`completed_${active.id}`);
    } catch {
      // ignore storage errors
    }
    setRevision((r) => r + 1);
    showToast(`Reset progress for ${active.name}.`, {
      skillId: active.id,
      steps: backup,
    });
  };

  const undoReset = () => {
    if (!toast?.undoData) return;
    try {
      localStorage.setItem(
        `completed_${toast.undoData.skillId}`,
        JSON.stringify(toast.undoData.steps)
      );
    } catch {
      // ignore storage errors
    }
    setRevision((r) => r + 1);
    setToast(null);
  };

  const copyShareLink = async () => {
    if (!selectedSkill) return;
    const url = `${window.location.origin}/learning-path?skill=${encodeURIComponent(selectedSkill)}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Roadmap link copied to clipboard!");
    } catch {
      showToast("Could not copy link.");
    }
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
          <h1>Learning Path &amp; Tracker</h1>
          <p>
            Check off steps as you learn to track your progress automatically.
          </p>
        </div>

        <div className="progress-card">
          <div className="progress-top">
            <div>
              <h2 id="progressSkill" style={{ fontSize: "20px" }}>
                {activeSkill ? activeSkill.name : "No skill selected yet"}
              </h2>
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

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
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
            <div className="empty-state-box">
              <div className="empty-state-icon" aria-hidden="true">
                🧭
              </div>
              <p className="empty-state">
                Select a skill above to view its step-by-step roadmap, or take
                our quick quiz for personalized matches.
              </p>
              <Link href="/find-my-skill" className="primary-btn">
                Take the Quiz &rarr;
              </Link>
            </div>
          ) : (
            <>
              <div className="roadmap-header roadmap-header-row">
                <div>
                  <h3>{activeSkill.name} Roadmap</h3>
                  <p>Follow these steps to start learning.</p>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="secondary-btn"
                    style={{ padding: "6px 10px", fontSize: "13px" }}
                    onClick={copyShareLink}
                  >
                    Copy link
                  </button>
                  {completed.length > 0 && (
                    <button
                      type="button"
                      className="danger-link"
                      onClick={resetProgress}
                    >
                      Reset progress
                    </button>
                  )}
                </div>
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

      {toast && (
        <Toast
          message={toast.message}
          actionLabel={toast.undoData ? "Undo" : undefined}
          onAction={toast.undoData ? undoReset : undefined}
        />
      )}
    </>
  );
}
