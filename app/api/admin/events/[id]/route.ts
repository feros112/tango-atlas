import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const decisionSchema = z.object({
    action: z.enum(["APPROVE", "REJECT"]),
});

export async function PATCH(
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
        const { action } = await decisionSchema.parseAsync(body);

        const event = await prisma.event.findUnique({ where: { id } });
        if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });

        const updated = await prisma.event.update({
            where: { id },
            data: {
                status: action === "APPROVE" ? "PUBLISHED" : "REJECTED",
                reviewedBy: session.user.id,
                reviewedAt: new Date()
            }
        });

        return NextResponse.json(updated);

    } catch (e: any) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
