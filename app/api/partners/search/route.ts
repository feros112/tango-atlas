import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MatchEngine } from "@/lib/matching";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();

        // Allow unauthenticated users to see sample profiles
        if (!session?.user?.id) {
            // Return sample profiles for demo/preview
            return NextResponse.json({
                candidates: [],
                message: "Please log in to search for dance partners"
            });
        }

        // 1. Fetch My Profile
        const myProfile = await prisma.tangoProfile.findUnique({
            where: { userId: session.user.id },
            include: {
                user: { select: { name: true, image: true } } // Get display info
            }
        });

        if (!myProfile) {
            return NextResponse.json({
                candidates: [],
                error: "Please complete your tango profile first",
                needsOnboarding: true
            }, { status: 200 });
        }

        const { searchParams } = new URL(req.url);
        // Optional filters
        const targetCityId = searchParams.get("cityId") || myProfile.cityId;
        const targetDate = searchParams.get("date") ? new Date(searchParams.get("date")!) : new Date();
        const roleFilter = searchParams.get("role"); // LEADER, FOLLOWER, BOTH
        const levelFilter = searchParams.get("level")?.split(",").filter(Boolean); // Array of levels
        const stylesFilter = searchParams.get("styles")?.split(",").filter(Boolean); // Array of styles

        // 2A. Find Locals (People living in targetCityId)
        const commonFilters: any = {
            userId: { not: session.user.id }
        };

        if (roleFilter && roleFilter !== "BOTH") {
            commonFilters.iAm = roleFilter;
        }
        if (levelFilter && levelFilter.length > 0) {
            commonFilters.level = { in: levelFilter };
        }
        if (stylesFilter && stylesFilter.length > 0) {
            commonFilters.styles = { hasSome: stylesFilter };
        }

        const localsQuery = targetCityId ? { ...commonFilters, cityId: targetCityId } : commonFilters;

        const locals = await prisma.tangoProfile.findMany({
            where: localsQuery,
            include: { user: { select: { name: true, image: true, subscriptionTier: true } } }
        });

        // 2B. Find Visitors (People with trip overlapping targetDate in targetCityId)
        // Only if we have a target city
        let visitors: any[] = [];
        if (targetCityId) {
            const trips = await prisma.tripPlan.findMany({
                where: {
                    cityId: targetCityId,
                    userId: { not: session.user.id },
                    startDate: { lte: targetDate },
                    endDate: { gte: targetDate }
                },
                include: {
                    user: {
                        include: { tangoProfile: true }
                    }
                }
            });

            // Extract profiles from trips
            visitors = trips.map((t: any) => t.user.tangoProfile).filter((p: any) => p !== null);
        }

        // Combine and Deduplicate
        const allCandidates = [...locals, ...visitors];
        // Dedupe by userId
        const uniqueCandidates = Array.from(new Map(allCandidates.map(c => [c.userId, c])).values());

        // 3. Apply Scoring
        const rankedCandidates = MatchEngine.sortCandidates(myProfile, uniqueCandidates);

        return NextResponse.json({
            myProfile: {
                styles: myProfile.styles,
                level: myProfile.level,
                role: myProfile.iAm
            },
            candidates: rankedCandidates
        });

    } catch (error) {
        console.error("Search Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
