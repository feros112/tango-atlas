import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const onboardingSchema = z.object({
    iAm: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    lookingFor: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "PRO"]),
    experienceYears: z.string(),
    styles: z.array(z.string()),
    danceGoals: z.array(z.string()),
    cityId: z.string(),
    travelScope: z.array(z.string()),
    availability: z.record(z.string(), z.array(z.string())),
    noDatingAgreed: z.boolean(),
});

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const data = onboardingSchema.parse(body);

        // Perform everything in a transaction to ensure consistency
        await prisma.$transaction(async (tx) => {
            // 1. Update/Create TangoProfile
            await tx.tangoProfile.upsert({
                where: { userId: session.user.id },
                update: {
                    iAm: data.iAm,
                    lookingFor: data.lookingFor,
                    level: data.level,
                    experienceYears: data.experienceYears,
                    cityId: data.cityId,
                    noDatingAgreed: data.noDatingAgreed,
                    // Keep the comma separated styles for backward compatibility or remove if fully migrated
                    styles: data.styles.join(","),
                },
                create: {
                    userId: session.user.id,
                    iAm: data.iAm,
                    lookingFor: data.lookingFor,
                    level: data.level,
                    experienceYears: data.experienceYears,
                    cityId: data.cityId,
                    noDatingAgreed: data.noDatingAgreed,
                    styles: data.styles.join(","),
                }
            });

            // 2. UserMobility
            await tx.userMobility.upsert({
                where: { userId: session.user.id },
                update: {
                    willingLocal: data.travelScope.includes("LOCAL"),
                    willingNational: data.travelScope.includes("NATIONAL"),
                    willingInternational: data.travelScope.includes("INTERNATIONAL"),
                },
                create: {
                    userId: session.user.id,
                    willingLocal: data.travelScope.includes("LOCAL"),
                    willingNational: data.travelScope.includes("NATIONAL"),
                    willingInternational: data.travelScope.includes("INTERNATIONAL"),
                }
            });

            // 3. UserStyles
            await tx.userStyle.deleteMany({ where: { userId: session.user.id } });
            await tx.userStyle.createMany({
                data: data.styles.map(s => ({ userId: session.user.id, style: s }))
            });

            // 4. UserGoals
            await tx.userGoal.deleteMany({ where: { userId: session.user.id } });
            await tx.userGoal.createMany({
                data: data.danceGoals.map(g => ({ userId: session.user.id, goal: g }))
            });

            // 5. Availability Slots
            await tx.availabilitySlot.deleteMany({ where: { userId: session.user.id } });
            const dayMap: Record<string, number> = {
                "MON": 1, "TUE": 2, "WED": 3, "THU": 4, "FRI": 5, "SAT": 6, "SUN": 0
            };
            const timeMap: Record<string, { start: number, end: number }> = {
                "Mañana": { start: 9, end: 12 },
                "Tarde": { start: 14, end: 18 },
                "Noche": { start: 20, end: 23 }
            };

            const slots = [];
            for (const [day, times] of Object.entries(data.availability)) {
                for (const t of times) {
                    const range = timeMap[t];
                    if (range) {
                        slots.push({
                            userId: session.user.id,
                            dayOfWeek: dayMap[day],
                            startTime: new Date(1970, 0, 1, range.start),
                            endTime: new Date(1970, 0, 1, range.end),
                        });
                    }
                }
            }
            if (slots.length > 0) {
                await tx.availabilitySlot.createMany({ data: slots });
            }
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Onboarding error:", error);
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
