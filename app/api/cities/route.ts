import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q || q.length < 2) {
        return NextResponse.json([]);
    }

    try {
        const cities = await prisma.city.findMany({
            where: {
                name: {
                    contains: q,
                },
            },
            include: {
                country: true,
            },
            take: 10,
        });

        return NextResponse.json(cities);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch cities" }, { status: 500 });
    }
}
