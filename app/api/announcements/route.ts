import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

// GET /api/announcements - Public endpoint
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const position = searchParams.get("position")
    const role = searchParams.get("role") || "USER"

    try {
        const now = new Date()

        const announcements = await prisma.announcement.findMany({
            where: {
                isActive: true,
                ...(position && { position }),
                OR: [
                    { startDate: null },
                    { startDate: { lte: now } }
                ],
                AND: [
                    {
                        OR: [
                            { endDate: null },
                            { endDate: { gte: now } }
                        ]
                    }
                ],
                targetRoles: {
                    contains: role
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            select: {
                id: true,
                title: true,
                message: true,
                type: true,
                position: true,
                isDismissible: true,
            }
        })

        return NextResponse.json({ announcements })
    } catch (error) {
        console.error("Error fetching public announcements:", error)
        return NextResponse.json({ error: "Failed to fetch announcements" }, { status: 500 })
    }
}
