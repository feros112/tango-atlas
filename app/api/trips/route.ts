import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const tripSchema = z.object({
    cityId: z.string().min(1),
    startDate: z.string().datetime(), // ISO String expectation
    endDate: z.string().datetime(),
    isPublic: z.boolean().default(true)
}).refine(data => new Date(data.startDate) < new Date(data.endDate), {
    message: "End date must be after start date",
    path: ["endDate"]
});

export async function GET(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const trips = await prisma.tripPlan.findMany({
        where: { userId: session.user.id },
        include: {
            city: true,
            country: true
        },
        orderBy: { startDate: 'asc' }
    });

    return NextResponse.json(trips);
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { cityId, startDate, endDate, isPublic } = await tripSchema.parseAsync(body);

        // Verify City exists
        const city = await prisma.city.findUnique({ where: { id: cityId } });
        if (!city) {
            return NextResponse.json({ error: "City not found" }, { status: 404 });
        }

        const trip = await prisma.tripPlan.create({
            data: {
                userId: session.user.id,
                cityId: city.id,
                countryId: city.countryId, // Auto-link country for easier querying
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                isPublic
            }
        });

        return NextResponse.json(trip);

    } catch (e: any) {
        if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
