import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const bookingSchema = z.object({
    serviceId: z.string().uuid(),
    scheduledAt: z.string().datetime().optional(),
});

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { searchParams } = new URL(req.url);
        const role = searchParams.get("role") || "customer"; // customer or provider

        const bookings = await prisma.booking.findMany({
            where: {
                ...(role === "customer" ? { userId: session.user.id } : { service: { userId: session.user.id } })
            },
            include: {
                review: {
                    select: { id: true, rating: true }
                },
                service: {
                    include: {
                        user: {
                            select: { name: true, image: true, id: true }
                        }
                    }
                },
                user: {
                    select: {
                        name: true,
                        image: true,
                        tangoProfile: {
                            select: { city: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json(bookings);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { serviceId, scheduledAt } = bookingSchema.parse(body);

        const booking = await prisma.booking.create({
            data: {
                serviceId,
                userId: session.user.id,
                scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
                status: "PENDING"
            }
        });

        return NextResponse.json(booking);
    } catch (error) {
        if (error instanceof z.ZodError) return NextResponse.json({ error: error.issues }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
