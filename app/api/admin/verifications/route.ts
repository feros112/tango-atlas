import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        // @ts-ignore
        if (!session?.user?.id || (session?.user?.role !== "ADMIN" && session?.user?.role !== "STAFF")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { searchParams } = new URL(req.url);
        const status = searchParams.get("status") || "PENDING";

        const verifications = await prisma.tangoProfile.findMany({
            where: {
                verificationStatus: status
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                        createdAt: true
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });

        return NextResponse.json(verifications);
    } catch (error) {
        console.error("Admin Verifications GET error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
