import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const admin = await checkRole(["ADMIN"]);
    if (!admin) return forbidden();

    try {
        const logs = await prisma.auditLog.findMany({
            include: {
                actor: { select: { id: true, name: true } }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json({ items: logs, total: logs.length });
    } catch (error) {
        console.error("Audit logs error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
