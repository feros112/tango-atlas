import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

// GET /api/banners - Public endpoint to get active banners
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const position = searchParams.get("position")
    const role = searchParams.get("role") || "USER"

    try {
        const now = new Date()

        const banners = await prisma.banner.findMany({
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
            orderBy: [
                { priority: "desc" },
                { createdAt: "desc" }
            ],
            select: {
                id: true,
                title: true,
                description: true,
                imageUrl: true,
                ctaText: true,
                ctaLink: true,
                position: true,
                priority: true,
            }
        })

        return NextResponse.json({ banners })
    } catch (error) {
        console.error("Error fetching public banners:", error)
        return NextResponse.json({ error: "Failed to fetch banners" }, { status: 500 })
    }
}
