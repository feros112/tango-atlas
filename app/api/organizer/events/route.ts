import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Check if user is organizer
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { subscriptionTier: true }
        });

        if (user?.subscriptionTier !== "ORGANIZER" && user?.subscriptionTier !== "PRO" && session.user.role !== "ADMIN") {
            return NextResponse.json({ error: "Access denied. Organizer tier required." }, { status: 403 });
        }

        const events = await prisma.event.findMany({
            where: { createdBy: session.user.id },
            include: {
                _count: {
                    // @ts-ignore
                    select: { registrations: true, favorites: true }
                },
                venue: true,
                city: true
            },
            orderBy: { startsAt: "desc" }
        });

        return NextResponse.json(events);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
