import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ eventId: string }> }
) {
    const user = await checkRole(["STAFF", "ADMIN"]);
    if (!user) return forbidden();

    const { eventId } = await params;

    try {
        const body = await req.json().catch(() => ({}));
        const { reason } = body;

        const event = await prisma.event.update({
            where: { id: eventId },
            data: {
                status: "REJECTED",
                description: reason ? `REJECTED: ${reason}. Original: ${reason}` : undefined, // Or add a specific field
                reviewedBy: user.id,
                reviewedAt: new Date()
            }
        });

        return NextResponse.json(event);
    } catch (error) {
        console.error("Event reject error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
