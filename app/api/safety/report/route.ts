import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const reportSchema = z.object({
    reportedUserId: z.string().min(1),
    reason: z.string().min(1),
    details: z.string().optional()
});

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { reportedUserId, reason, details } = await reportSchema.parseAsync(body);

        if (reportedUserId === session.user.id) {
            return NextResponse.json({ error: "Cannot report yourself" }, { status: 400 });
        }

        const report = await prisma.report.create({
            data: {
                reporterId: session.user.id,
                reportedUserId: reportedUserId,
                reason,
                details,
                status: "PENDING_REVIEW"
            }
        });

        return NextResponse.json(report);

    } catch (e: any) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
