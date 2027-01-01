import { PrismaClient } from "@prisma/client";
import { questions, skills } from "../lib/skills";

const prisma = new PrismaClient();

async function main() {
  for (let sIdx = 0; sIdx < skills.length; sIdx++) {
    const skill = skills[sIdx];
    await prisma.skill.upsert({
      where: { id: skill.id },
      update: {
        name: skill.name,
        code: skill.code,
        description: skill.description,
        sortOrder: sIdx,
      },
      create: {
        id: skill.id,
        name: skill.name,
        code: skill.code,
        description: skill.description,
        sortOrder: sIdx,
      },
    });

    for (let i = 0; i < skill.steps.length; i++) {
      await prisma.skillStep.upsert({
        where: {
          skillId_stepIndex: { skillId: skill.id, stepIndex: i },
        },
        update: { title: skill.steps[i] },
        create: {
          skillId: skill.id,
          stepIndex: i,
          title: skill.steps[i],
        },
      });
    }
  }

  const existingQuestions = await prisma.quizQuestion.count();
  if (existingQuestions === 0) {
    for (let qIdx = 0; qIdx < questions.length; qIdx++) {
      const q = questions[qIdx];
      await prisma.quizQuestion.create({
        data: {
          prompt: q.question,
          sortOrder: qIdx,
          options: {
            create: q.options.map((opt) => ({
              text: opt.text,
              skillId: opt.skill,
            })),
          },
        },
      });
    }
  }

  console.log("Seeded FindMySkill Neon Postgres database.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
