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
        const event = await prisma.event.update({
            where: { id: eventId },
            data: {
                status: "APPROVED",
                reviewedBy: user.id,
                reviewedAt: new Date()
            }
        });

        return NextResponse.json(event);
    } catch (error) {
        console.error("Event approve error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
