import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { NextResponse } from "next/server";
import { z } from "zod";

const resolveSchema = z.object({
    action: z.enum(["DISMISS", "RESOLVED"])
});

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        if (session.user.role !== "ADMIN" && session.user.role !== "STAFF") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const { id } = await params;
        const body = await req.json();
        const { action } = await resolveSchema.parseAsync(body);

        const report = await prisma.report.findUnique({ where: { id } });
        if (!report) return NextResponse.json({ error: "Report not found" }, { status: 404 });

        const updated = await prisma.report.update({
            where: { id },
            data: {
                status: action,
                reviewedBy: session.user.id,
                reviewedAt: new Date()
            }
        });

        // Log Audit
        await logAudit({
            actorId: session.user.id,
            action: `REPORT_${action}`,
            entityType: "REPORT",
            entityId: id,
            metadata: { reason: report.reason }
        });

        return NextResponse.json(updated);

    } catch (e: any) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
