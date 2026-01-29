import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId } = await params;

    const profile = await prisma.tangoProfile.findUnique({
        where: { userId },
        include: {
            user: {
                include: {
                    mobility: true,
                    goals: true,
                    stylesList: true,
                    tripPlans: {
                        include: {
                            city: true
                        },
                        orderBy: {
                            startDate: 'asc'
                        }
                    }
                }
            },
            city: true
        }
    });

    if (!profile) {
        return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    // TODO: Add privacy check (e.g., if showCityOnly is true, hide advanced details for non-connections)

    return NextResponse.json(profile);
}
