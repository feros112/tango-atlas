import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { cityId, countryId, startDate, endDate, visibility } = body;

        const trip = await prisma.tripPlan.create({
            data: {
                userId: session.user.id,
                cityId,
                countryId,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                isPublic: visibility === "PUBLIC"
            }
        });

        return NextResponse.json(trip, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
