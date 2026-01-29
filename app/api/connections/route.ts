import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const requestSchema = z.object({
    targetUserId: z.string().min(1),
    message: z.string().optional(),
});

// GET: List connections of current user
export async function GET(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || undefined; // "PENDING", "ACCEPTED"

    const connections = await prisma.connection.findMany({
        where: {
            OR: [
                { requesterId: session.user.id },
                { receiverId: session.user.id }
            ],
            ...(status ? { status } : {})
        },
        include: {
            requester: {
                select: {
                    id: true,
                    name: true,
                    image: true,
                    tangoProfile: {
                        select: {
                            iAm: true,
                            level: true
                        }
                    }
                }
            },
            receiver: {
                select: {
                    id: true,
                    name: true,
                    image: true,
                    tangoProfile: {
                        select: {
                            iAm: true,
                            level: true
                        }
                    }
                }
            },
        }
    });

    return NextResponse.json(connections);
}

// POST: Send connection request
export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { targetUserId, message } = await requestSchema.parseAsync(body);

        if (targetUserId === session.user.id) {
            return NextResponse.json({ error: "Cannot connect with self" }, { status: 400 });
        }

        // Check if connection already exists
        const existing = await prisma.connection.findFirst({
            where: {
                OR: [
                    { requesterId: session.user.id, receiverId: targetUserId },
                    { requesterId: targetUserId, receiverId: session.user.id }
                ]
            }
        });

        if (existing) {
            return NextResponse.json({ error: "Connection already exists or pending", status: existing.status }, { status: 409 });
        }

        // Check blocked status (Mission 4 Requirement)
        const blocked = await prisma.block.findFirst({
            where: {
                OR: [
                    { blockerId: session.user.id, blockedId: targetUserId },
                    { blockerId: targetUserId, blockedId: session.user.id }
                ]
            }
        });

        if (blocked) {
            return NextResponse.json({ error: "Cannot connect with this user" }, { status: 403 });
        }

        const connection = await prisma.connection.create({
            data: {
                requesterId: session.user.id,
                receiverId: targetUserId,
                status: "PENDING",
                message: message || ""
            }
        });

        return NextResponse.json(connection);

    } catch (e) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
