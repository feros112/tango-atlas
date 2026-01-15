import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const msgSchema = z.object({
    receiverId: z.string().min(1),
    content: z.string().min(1, "Message cannot be empty").max(2000, "Message too long"),
});

// POST: Send a message
export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { receiverId, content } = await msgSchema.parseAsync(body);

        if (receiverId === session.user.id) {
            return NextResponse.json({ error: "Cannot message self" }, { status: 400 });
        }

        // 1. Verify Connection Exists and is ACCEPTED
        const connection = await prisma.connection.findFirst({
            where: {
                OR: [
                    { requesterId: session.user.id, receiverId: receiverId },
                    { requesterId: receiverId, receiverId: session.user.id }
                ],
                status: "ACCEPTED"
            }
        });

        if (!connection) {
            return NextResponse.json({ error: "You are not connected with this user." }, { status: 403 });
        }

        // 2. Check Block Status (Double safety)
        const blocked = await prisma.block.findFirst({
            where: {
                OR: [
                    { blockerId: session.user.id, blockedId: receiverId },
                    { blockerId: receiverId, blockedId: session.user.id }
                ]
            }
        });

        if (blocked) {
            return NextResponse.json({ error: "Cannot message this user." }, { status: 403 });
        }

        // 3. Create Message
        const message = await prisma.message.create({
            data: {
                connectionId: connection.id,
                senderId: session.user.id,
                receiverId: receiverId,
                body: content,
                read: false
            }
        });

        return NextResponse.json(message);

    } catch (e: any) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
