import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET: Get my goals
export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const goals = await prisma.userGoal.findMany({
        where: { userId: session.user.id }
    });

    return NextResponse.json({ goals: goals.map(g => g.goal) });
}

// PUT: Replace my goals
export async function PUT(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { goals } = body; // Array of strings

        await prisma.$transaction([
            prisma.userGoal.deleteMany({ where: { userId: session.user.id } }),
            prisma.userGoal.createMany({
                data: goals.map((g: string) => ({ userId: session.user.id, goal: g }))
            })
        ]);

        return NextResponse.json({ goals });
    } catch (error) {
        console.error("Goals error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
