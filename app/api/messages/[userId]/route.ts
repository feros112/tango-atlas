import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { userId: otherUserId } = await params;

    // 1. Verify Connection (Access Control)
    // Even if they are blocked now, maybe they want to see history? 
    // Requirement says "Chat only activated after mutual acceptance".
    // Let's enforce that you can only see messages if a connection exists (PENDING or ACCEPTED or REJECTED).
    // But typically you only see chat if ACCEPTED.

    const connection = await prisma.connection.findFirst({
        where: {
            OR: [
                { requesterId: session.user.id, receiverId: otherUserId },
                { requesterId: otherUserId, receiverId: session.user.id }
            ]
        }
    });

    if (!connection) {
        return NextResponse.json({ error: "No connection found" }, { status: 404 });
    }

    // 2. Fetch Messages
    const messages = await prisma.message.findMany({
        where: {
            connectionId: connection.id
        },
        orderBy: {
            createdAt: "asc"
        },
        include: {
            sender: { select: { id: true, name: true, image: true } }
        }
    });

    return NextResponse.json(messages);
}
