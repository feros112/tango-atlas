import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await auth();
    // Strict admin/staff check
    // @ts-ignore
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "STAFF")) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    try {
        const stats = await prisma.$transaction([
            prisma.event.count({ where: { status: "PENDING_REVIEW" } }),
            prisma.report.count({ where: { status: "PENDING_REVIEW" } }),
            prisma.user.count(),
            prisma.auditLog.count({ where: { action: { startsWith: "CLAWDBOT_SAFETY" } } })
        ]);

        return NextResponse.json({
            pendingEvents: stats[0],
            activeReports: stats[1],
            totalUsers: stats[2],
            clawdbotScans: stats[3]
        });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
