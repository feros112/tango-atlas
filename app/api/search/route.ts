import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { searchParams } = new URL(req.url);
        const query = searchParams.get("q") || "";

        if (query.length < 2) {
            return NextResponse.json({ users: [], events: [], services: [] });
        }

        const [users, events, services] = await Promise.all([
            // 1. Search Users/Dancers
            prisma.user.findMany({
                where: {
                    name: { contains: query, mode: "insensitive" },
                    tangoProfile: { isNot: null }
                },
                select: {
                    id: true,
                    name: true,
                    image: true,
                    subscriptionTier: true,
                    tangoProfile: {
                        select: { city: { select: { name: true } }, iAm: true, level: true, isVerified: true }
                    }
                },
                take: 5
            }),
            // 2. Search Events
            prisma.event.findMany({
                where: {
                    title: { contains: query, mode: "insensitive" },
                    status: "PUBLISHED"
                },
                select: {
                    id: true,
                    title: true,
                    city: { select: { name: true } },
                    startsAt: true,
                    isPromoted: true
                },
                take: 5
            }),
            // 3. Search Services
            prisma.service.findMany({
                where: {
                    OR: [
                        { title: { contains: query, mode: "insensitive" } },
                        { category: { contains: query, mode: "insensitive" } }
                    ],
                    isActive: true
                },
                include: {
                    user: {
                        select: { name: true, image: true, tangoProfile: { select: { isVerified: true } } }
                    }
                },
                take: 5
            })
        ]);

        return NextResponse.json({ users, events, services });
    } catch (error) {
        console.error("Global Search GET error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
