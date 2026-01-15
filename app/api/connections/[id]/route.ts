import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const updateSchema = z.object({
    action: z.enum(["ACCEPT", "REJECT"]),
});

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> } // Params is a Promise in Next 15
) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { id } = await params;
        const body = await req.json();
        const { action } = await updateSchema.parseAsync(body);

        const connection = await prisma.connection.findUnique({
            where: { id }
        });

        if (!connection) {
            return NextResponse.json({ error: "Connection not found" }, { status: 404 });
        }

        // Security: Only the RECEIVER can accept/reject.
        // (Optional: Requester could Cancel? But simple MVP scope: Accept/Reject)
        if (connection.receiverId !== session.user.id) {
            return NextResponse.json({ error: "You are not authorized to update this request" }, { status: 403 });
        }

        if (connection.status !== "PENDING") {
            return NextResponse.json({ error: "Connection already processed" }, { status: 400 });
        }

        const updated = await prisma.connection.update({
            where: { id },
            data: {
                status: action === "ACCEPT" ? "ACCEPTED" : "REJECTED",
                respondedAt: new Date()
            }
        });

        return NextResponse.json(updated);

    } catch (e) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
