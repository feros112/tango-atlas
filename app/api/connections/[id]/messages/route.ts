import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET: List messages for a connection
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id: connectionId } = await params;

    try {
        const connection = await prisma.connection.findUnique({
            where: { id: connectionId }
        });

        if (!connection) return NextResponse.json({ error: "Not Found" }, { status: 404 });
        if (connection.requesterId !== session.user.id && connection.receiverId !== session.user.id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const messages = await prisma.message.findMany({
            where: { connectionId },
            orderBy: { createdAt: "asc" },
            include: {
                sender: { select: { id: true, name: true, image: true } }
            }
        });

        return NextResponse.json({ items: messages });
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// POST: Send a message in a connection
export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id: connectionId } = await params;

    try {
        const body = await req.json();
        const { body: content } = body;

        const connection = await prisma.connection.findUnique({
            where: { id: connectionId }
        });

        if (!connection) return NextResponse.json({ error: "Not Found" }, { status: 404 });
        if (connection.status !== "ACCEPTED") {
            return NextResponse.json({ error: "Chat disabled until accepted" }, { status: 403 });
        }

        const isRequester = connection.requesterId === session.user.id;
        const isReceiver = connection.receiverId === session.user.id;
        if (!isRequester && !isReceiver) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

        const receiverId = isRequester ? connection.receiverId : connection.requesterId;

        const message = await prisma.message.create({
            data: {
                connectionId,
                senderId: session.user.id,
                receiverId,
                body: content,
            }
        });

        return NextResponse.json(message, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
