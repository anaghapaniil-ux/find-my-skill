import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const dbSkills = await prisma.skill.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        steps: { orderBy: { stepIndex: "asc" } },
      },
    });

    const skills = dbSkills.map((skill) => ({
      id: skill.id,
      name: skill.name,
      code: skill.code,
      description: skill.description,
      steps: skill.steps.map((step) => step.title),
    }));

    return NextResponse.json({ skills });
  } catch (error) {
    console.error("GET /api/skills failed:", error);
    return NextResponse.json(
      { error: "Failed to load skills" },
      { status: 500 }
    );
  }
}
