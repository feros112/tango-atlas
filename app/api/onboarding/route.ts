import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

// Schema matching the Onboarding Form
const profileSchema = z.object({
    iAm: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    lookingFor: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "PRO"]),
    styles: z.array(z.string()).min(1, "Select at least one style"),
    bio: z.string().optional(),
    cityId: z.string().optional(),
    videoLinks: z.string().optional(),
    availability: z.record(z.string(), z.array(z.string())).optional(), // MON: ["TARDE", "NOCHE"]
});

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const data = await profileSchema.parseAsync(body);

        const stylesString = data.styles.join(","); // SQLite storage

        // Create Profile
        const profile = await prisma.tangoProfile.create({
            data: {
                userId: session.user.id,
                iAm: data.iAm,
                lookingFor: data.lookingFor,
                level: data.level,
                style: data.styles[0],
                styles: stylesString,
                bio: data.bio || "",
                cityId: data.cityId,
                videoLinks: data.videoLinks || ""
            }
        });

        // Add Availability Slots if provided
        if (data.availability) {
            const dayMap: Record<string, number> = {
                "MON": 1, "TUE": 2, "WED": 3, "THU": 4, "FRI": 5, "SAT": 6, "SUN": 0
            };

            const slots = [];
            for (const [dayKey, times] of Object.entries(data.availability)) {
                for (const time of times) {
                    slots.push({
                        userId: session.user.id,
                        dayOfWeek: dayMap[dayKey],
                        startTime: new Date(1970, 0, 1, time === "MAÑANA" ? 9 : time === "TARDE" ? 14 : 20),
                        endTime: new Date(1970, 0, 1, time === "MAÑANA" ? 12 : time === "TARDE" ? 18 : 23),
                    });
                }
            }
            if (slots.length > 0) {
                await prisma.availabilitySlot.createMany({ data: slots });
            }
        }

        return NextResponse.json(profile);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
