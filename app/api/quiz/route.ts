import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const dbQuestions = await prisma.quizQuestion.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        options: { orderBy: { id: "asc" } },
      },
    });

    const questions = dbQuestions.map((q) => ({
      id: q.id,
      question: q.prompt,
      options: q.options.map((opt) => ({
        text: opt.text,
        skill: opt.skillId,
      })),
    }));

    return NextResponse.json({ questions });
  } catch (error) {
    console.error("GET /api/quiz failed:", error);
    return NextResponse.json(
      { error: "Failed to load quiz questions" },
      { status: 500 }
    );
  }
}
