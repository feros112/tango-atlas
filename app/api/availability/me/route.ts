import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

interface AvailabilitySlotInput {
    dayOfWeek: number;
    startTime: string;
    endTime: string;
}

// GET: Get my availability
export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const slots = await prisma.availabilitySlot.findMany({
        where: { userId: session.user.id }
    });

    return NextResponse.json({
        slots: slots.map(s => ({
            dayOfWeek: s.dayOfWeek,
            startTime: s.startTime.toISOString().substring(11, 16),
            endTime: s.endTime.toISOString().substring(11, 16)
        }))
    });
}

// PUT: Replace my availability
export async function PUT(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { slots } = body; // Array of { dayOfWeek, startTime, endTime }

        await prisma.$transaction(async (tx) => {
            await tx.availabilitySlot.deleteMany({ where: { userId: session.user.id } });
            if (slots && slots.length > 0) {
                await tx.availabilitySlot.createMany({
                    data: slots.map((s: AvailabilitySlotInput) => {
                        // Create dates for the current year, month, day based on dayOfWeek or just a reference date
                        // The spec uses HH:mm. We store them as full DateTime in prisma usually but just for the time part.
                        const [startH, startM] = s.startTime.split(":");
                        const [endH, endM] = s.endTime.split(":");

                        return {
                            userId: session.user.id,
                            dayOfWeek: s.dayOfWeek,
                            startTime: new Date(1970, 0, 1, parseInt(startH), parseInt(startM)),
                            endTime: new Date(1970, 0, 1, parseInt(endH), parseInt(endM)),
                        };
                    })
                });
            }
        });

        return NextResponse.json({ slots });
    } catch (error) {
        console.error("Availability error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
