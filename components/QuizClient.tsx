"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { getLearningPathUrl, questions, skills, type Skill } from "@/lib/skills";

type Stage = "intro" | "questions" | "results";

export function QuizClient() {
  const [stage, setStage] = useState<Stage>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const recommendations = useMemo<Skill[]>(() => {
    if (stage !== "results") return [];
    const scores: Record<string, number> = {};
    skills.forEach((skill) => {
      scores[skill.id] = 0;
    });
    answers.forEach((answer) => {
      if (answer in scores) scores[answer]++;
    });
    return [...skills].sort((a, b) => scores[b.id] - scores[a.id]).slice(0, 3);
  }, [answers, stage]);

  const saveSelectedSkill = (id: string) => {
    try {
      localStorage.setItem("selectedSkill", id);
    } catch {
      // ignore storage errors
    }
  };

  const beginQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setStage("questions");
  };

  const retakeQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setStage("intro");
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const selectAnswer = (skillId: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentQuestion] = skillId;
      return next;
    });
  };

  const nextQuestion = () => {
    if (!answers[currentQuestion]) return;
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setStage("results");
      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 0);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const question = questions[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <section className="quiz-section" id="quiz" ref={sectionRef}>
      <div className="section-heading">
        <span className="tagline">LET&apos;S FIND YOUR DIRECTION</span>
        <h2>Discover Your Skills</h2>
        <p>
          Answer 6 simple questions to get tailored skill matches and open your
          learning path.
        </p>
      </div>

      {stage !== "results" && (
        <div className="quiz-box" id="quizBox">
          {stage === "intro" ? (
            <div className="quiz-intro">
              <div className="quiz-badge">QUIZ</div>
              <h3>Ready to discover your potential?</h3>
              <p>
                There are no right or wrong answers. Pick what sounds most
                interesting to you.
              </p>
              <button
                type="button"
                className="primary-btn"
                onClick={beginQuiz}
              >
                Start Quiz
              </button>
            </div>
          ) : (
            <>
              <div className="quiz-counter">
                QUESTION {currentQuestion + 1} OF {questions.length}
              </div>

              <div className="quiz-progress">
                <div style={{ width: `${progressPercent}%` }} />
              </div>

              <h3 className="quiz-question">{question.question}</h3>

              <div className="quiz-options">
                {question.options.map((option) => (
                  <button
                    key={option.text}
                    type="button"
                    className={`option-btn${answers[currentQuestion] === option.skill ? " selected" : ""}`}
                    onClick={() => selectAnswer(option.skill)}
                  >
                    {option.text}
                  </button>
                ))}
              </div>

              <div className="quiz-controls">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={previousQuestion}
                  disabled={currentQuestion === 0}
                >
                  &larr; Previous
                </button>

                <button
                  type="button"
                  className="primary-btn"
                  id="nextBtn"
                  onClick={nextQuestion}
                  disabled={!answers[currentQuestion]}
                >
                  {currentQuestion === questions.length - 1
                    ? "See Results"
                    : "Next \u2192"}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {stage === "results" && (
        <div id="resultBox" className="result-box" ref={resultRef}>
          <div className="result-header">
            <div className="quiz-badge">TOP MATCHES</div>
            <h2>Your Skill Discovery Results</h2>
            <p>
              Based on your answers, here are three skills you may enjoy
              exploring.
            </p>
          </div>

          {recommendations.map((skill, index) => (
            <div key={skill.id} className="result-item">
              <h3>
                {index + 1}. {skill.name}
              </h3>
              <p>{skill.description}</p>
              <Link
                className="primary-btn result-btn"
                href={getLearningPathUrl(skill.id)}
                onClick={() => saveSelectedSkill(skill.id)}
              >
                Start Learning Path &rarr;
              </Link>
            </div>
          ))}

          <p className="result-note">
            Select a recommendation above to open its step-by-step learning
            path.
          </p>

          <div className="result-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={retakeQuiz}
            >
              Retake Quiz
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
