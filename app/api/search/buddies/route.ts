import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MatchEngine, FullProfile } from "@/lib/matching";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const cityId = searchParams.get("cityId");
    // Other filters could be extracted here

    try {
        // 1. Get current user's full profile
        const me = await prisma.tangoProfile.findUnique({
            where: { userId: session.user.id },
            include: {
                user: {
                    include: {
                        mobility: true,
                        goals: true,
                        stylesList: true,
                        availabilitySlots: true,
                    }
                }
            }
        }) as FullProfile | null;

        if (!me) {
            return NextResponse.json({ error: "Profile not found" }, { status: 404 });
        }

        // 2. Query candidates based on basic SQL filters
        // Using Prisma instead of raw SQL for better type safety and relationship handling
        const candidates = await prisma.tangoProfile.findMany({
            where: {
                userId: { not: session.user.id },
                user: {
                    isActive: true,
                    role: "USER",
                    // Block filter logic would go here in a more complex setup
                },
                // Optional city filter
                ...(cityId ? { cityId } : {}),
            },
            include: {
                user: {
                    include: {
                        mobility: true,
                        goals: true,
                        stylesList: true,
                        availabilitySlots: true,
                    }
                }
            },
            take: 100, // Limit to 100 candidates for processing
        }) as FullProfile[];

        // 3. Compute scores and explanation using MatchEngine
        const results = MatchEngine.sortCandidates(me, candidates);

        return NextResponse.json(results);
    } catch (error) {
        console.error("Search buddies error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
