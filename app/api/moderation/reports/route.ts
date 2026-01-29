import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const user = await checkRole(["STAFF", "ADMIN"]);
    if (!user) return forbidden();

    try {
        const reports = await prisma.report.findMany({
            include: {
                reporter: { select: { id: true, name: true } },
                reportedUser: { select: { id: true, name: true } },
                reviewer: { select: { id: true, name: true } }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json({ items: reports, total: reports.length });
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
