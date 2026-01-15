import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Check for Tango Pro subscription
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { subscriptionTier: true }
        });

        if (user?.subscriptionTier !== "PRO" && user?.subscriptionTier !== "ORGANIZER") {
            return NextResponse.json({
                restricted: true,
                message: "Actualiza a Tango Pro para ver quién te guardó como favorito."
            });
        }

        const favorites = await prisma.userFavorite.findMany({
            where: { followingId: session.user.id },
            include: {
                follower: {
                    include: {
                        tangoProfile: {
                            include: { city: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json(favorites);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
