import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ reportId: string }> }
) {
    const user = await checkRole(["STAFF", "ADMIN"]);
    if (!user) return forbidden();

    const { reportId } = await params;

    try {
        const body = await req.json();
        const { status, note } = body;

        const report = await prisma.report.update({
            where: { id: reportId },
            data: {
                status,
                details: note, // Mapping 'note' to 'details' in schema
                reviewedBy: user.id,
                reviewedAt: new Date()
            },
            include: {
                reporter: true,
                reportedUser: true
            }
        });

        return NextResponse.json(report);
    } catch (error) {
        console.error("Report update error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
