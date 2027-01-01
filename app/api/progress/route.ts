import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const sessionKey = request.nextUrl.searchParams.get("sessionKey")?.trim();
  const skillId = request.nextUrl.searchParams.get("skillId")?.trim();

  if (!sessionKey || !skillId) {
    return NextResponse.json(
      { error: "sessionKey and skillId are required" },
      { status: 400 }
    );
  }

  try {
    const rows = await prisma.userProgress.findMany({
      where: { sessionKey, skillId, completed: true },
      orderBy: { stepIndex: "asc" },
      select: { stepIndex: true },
    });

    return NextResponse.json({
      skillId,
      completedSteps: rows.map((r) => r.stepIndex),
    });
  } catch (error) {
    console.error("GET /api/progress failed:", error);
    return NextResponse.json(
      { error: "Failed to load progress" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      sessionKey?: string;
      skillId?: string;
      stepIndex?: number;
      completed?: boolean;
    };

    const sessionKey = body.sessionKey?.trim();
    const skillId = body.skillId?.trim();
    const stepIndex = body.stepIndex;
    const completed = Boolean(body.completed);

    if (
      !sessionKey ||
      !skillId ||
      typeof stepIndex !== "number" ||
      !Number.isInteger(stepIndex) ||
      stepIndex < 0
    ) {
      return NextResponse.json(
        { error: "Valid sessionKey, skillId, and stepIndex are required" },
        { status: 400 }
      );
    }

    await prisma.userProgress.upsert({
      where: {
        sessionKey_skillId_stepIndex: { sessionKey, skillId, stepIndex },
      },
      update: { completed },
      create: { sessionKey, skillId, stepIndex, completed },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("POST /api/progress failed:", error);
    return NextResponse.json(
      { error: "Failed to save progress" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const sessionKey = request.nextUrl.searchParams.get("sessionKey")?.trim();
  const skillId = request.nextUrl.searchParams.get("skillId")?.trim();

  if (!sessionKey || !skillId) {
    return NextResponse.json(
      { error: "sessionKey and skillId are required" },
      { status: 400 }
    );
  }

  try {
    await prisma.userProgress.deleteMany({
      where: { sessionKey, skillId },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/progress failed:", error);
    return NextResponse.json(
      { error: "Failed to reset progress" },
      { status: 500 }
    );
  }
}
