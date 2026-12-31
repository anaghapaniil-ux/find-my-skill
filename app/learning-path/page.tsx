import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningPathClient } from "@/components/LearningPathClient";

export const metadata: Metadata = {
  title: "Learning Path | FindMySkill",
  description:
    "Follow your step-by-step skill roadmap and track your learning progress.",
};

export default function LearningPathPage() {
  return (
    <Suspense
      fallback={
        <section className="progress-section">
          <div className="progress-card">
            <p className="empty-state">Loading learning path...</p>
          </div>
        </section>
      }
    >
      <LearningPathClient />
    </Suspense>
  );
}
