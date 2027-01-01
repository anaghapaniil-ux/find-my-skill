import { prisma } from "@/lib/prisma";
import { questions as fallbackQuestions, skills as fallbackSkills, type QuizQuestion, type Skill } from "@/lib/skills";

export async function getSkillsFromDb(): Promise<Skill[]> {
  try {
    const dbSkills = await prisma.skill.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        steps: { orderBy: { stepIndex: "asc" } },
      },
    });

    if (dbSkills.length === 0) return fallbackSkills;

    return dbSkills.map((skill) => ({
      id: skill.id,
      name: skill.name,
      code: skill.code,
      description: skill.description,
      steps: skill.steps.map((step) => step.title),
    }));
  } catch (error) {
    console.error("getSkillsFromDb failed, using fallback:", error);
    return fallbackSkills;
  }
}

export async function getQuestionsFromDb(): Promise<QuizQuestion[]> {
  try {
    const dbQuestions = await prisma.quizQuestion.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        options: { orderBy: { id: "asc" } },
      },
    });

    if (dbQuestions.length === 0) return fallbackQuestions;

    return dbQuestions.map((q) => ({
      question: q.prompt,
      options: q.options.map((opt) => ({
        text: opt.text,
        skill: opt.skillId,
      })),
    }));
  } catch (error) {
    console.error("getQuestionsFromDb failed, using fallback:", error);
    return fallbackQuestions;
  }
}
