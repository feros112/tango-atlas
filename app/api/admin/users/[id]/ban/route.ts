import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { NextResponse } from "next/server";

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        if (session.user.role !== "ADMIN" && session.user.role !== "STAFF") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const { id } = await params;

        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        // Ban User (Deactivate)
        const updated = await prisma.user.update({
            where: { id },
            data: { isActive: false }
        });

        // Log Audit
        await logAudit({
            actorId: session.user.id,
            action: "USER_BAN",
            entityType: "USER",
            entityId: id,
            metadata: { previousStatus: "ACTIVE" }
        });

        return NextResponse.json(updated);

    } catch (e: any) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
