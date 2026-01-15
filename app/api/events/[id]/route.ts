import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        // Increment view count
        const event = await prisma.event.update({
            where: { id },
            data: {
                // @ts-ignore
                viewCount: { increment: 1 }
            },
            include: {
                city: true,
                organizer: true,
                venue: true,
                _count: {
                    // @ts-ignore
                    select: { registrations: true, favorites: true }
                }
            }
        });

        return NextResponse.json(event);
    } catch (error) {
        console.error("Error fetching event:", error);
        return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
}
