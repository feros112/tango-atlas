import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id: eventId } = await params;
        const userId = session.user.id;

        // Check if event exists
        const event = await prisma.event.findUnique({
            where: { id: eventId }
        });

        if (!event) {
            return NextResponse.json({ error: "Event not found" }, { status: 404 });
        }

        // Toggle registration
        // @ts-ignore - Prisma property sync issue
        const existing = await prisma.eventRegistration.findUnique({
            where: {
                userId_eventId: { userId, eventId }
            }
        });

        if (existing) {
            // @ts-ignore
            await prisma.eventRegistration.delete({
                where: {
                    userId_eventId: { userId, eventId }
                }
            });
            return NextResponse.json({ registered: false });
        } else {
            // @ts-ignore
            await prisma.eventRegistration.create({
                data: { userId, eventId }
            });
            return NextResponse.json({ registered: true });
        }
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await auth();
        const { id: eventId } = await params;

        const count = await prisma.eventRegistration.count({
            where: { eventId }
        });

        if (!session?.user?.id) {
            return NextResponse.json({ registered: false, count });
        }

        const registration = await prisma.eventRegistration.findUnique({
            where: {
                userId_eventId: {
                    userId: session.user.id,
                    eventId: eventId
                }
            }
        });

        return NextResponse.json({
            registered: !!registration,
            count
        });
    } catch (error) {
        return NextResponse.json({ registered: false, count: 0 });
    }
}
