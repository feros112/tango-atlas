import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    if (session.user.role !== "ADMIN" && session.user.role !== "STAFF") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const reports = await prisma.report.findMany({
        where: { status: "PENDING_REVIEW" },
        include: {
            reporter: { select: { name: true, email: true } },
            reportedUser: { select: { name: true, email: true, id: true } }
        },
        orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(reports);
}
