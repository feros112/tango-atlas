import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Security: Only Staff/Admin
    if (session.user.role !== "ADMIN" && session.user.role !== "STAFF") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Fetch PENDING reviews
    const pendingEvents = await prisma.event.findMany({
        where: { status: "PENDING_REVIEW" },
        include: {
            creator: { select: { name: true, email: true } },
            city: true
        },
        orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(pendingEvents);
}
