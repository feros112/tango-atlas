import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const eventSchema = z.object({
    title: z.string().min(1),
    type: z.string().min(1), // Milonga, Class, Festival
    startsAt: z.string().datetime(),
    description: z.string().optional(),
    cityId: z.string().optional() // Optional for now, but recommended
});

// GET: List PUBLISHED events
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const cityId = searchParams.get("cityId");

    const events = await prisma.event.findMany({
        where: {
            status: "APPROVED",
            ...(cityId ? { cityId } : {})
        },
        include: {
            city: true,
            organizer: true,
            venue: true
        },
        orderBy: [
            { isPromoted: 'desc' },
            { startsAt: 'asc' }
        ]
    });

    return NextResponse.json(events);
}

// POST: Create Event (Pending Review)
export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { title, type, startsAt, description, cityId } = await eventSchema.parseAsync(body);

        const event = await prisma.event.create({
            data: {
                title,
                type,
                startsAt: new Date(startsAt),
                description,
                cityId,
                status: "PENDING_REVIEW",
                createdBy: session.user.id
            }
        });

        return NextResponse.json(event);

    } catch (e: unknown) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
