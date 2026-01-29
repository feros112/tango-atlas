import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const trips = await prisma.tripPlan.findMany({
        where: { userId: session.user.id },
        include: {
            city: true,
            country: true
        },
        orderBy: { startDate: "asc" }
    });

    return NextResponse.json({ items: trips });
}
