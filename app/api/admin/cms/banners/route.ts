import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"
import { z } from "zod"

const bannerSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    imageUrl: z.string().url().optional(),
    ctaText: z.string().optional(),
    ctaLink: z.string().url().optional(),
    position: z.enum(["homepage_top", "homepage_middle", "sidebar"]),
    priority: z.number().int().default(0),
    isActive: z.boolean().default(true),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    targetRoles: z.string().default("USER,PRO,ORGANIZER,ADMIN"),
})

// GET /api/admin/cms/banners - List all banners
export async function GET() {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        const banners = await prisma.banner.findMany({
            include: {
                creator: {
                    select: {
                        name: true,
                        email: true,
                    }
                }
            },
            orderBy: [
                { position: "asc" },
                { priority: "desc" },
                { createdAt: "desc" }
            ]
        })

        return NextResponse.json({ banners })
    } catch (error) {
        console.error("Error fetching banners:", error)
        return NextResponse.json({ error: "Failed to fetch banners" }, { status: 500 })
    }
}

// POST /api/admin/cms/banners - Create new banner
export async function POST(request: Request) {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        const body = await request.json()
        const validatedData = bannerSchema.parse(body)

        const banner = await prisma.banner.create({
            data: {
                ...validatedData,
                startDate: validatedData.startDate ? new Date(validatedData.startDate) : null,
                endDate: validatedData.endDate ? new Date(validatedData.endDate) : null,
                createdBy: session.user.id,
            },
            include: {
                creator: {
                    select: {
                        name: true,
                        email: true,
                    }
                }
            }
        })

        return NextResponse.json({ banner }, { status: 201 })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: "Validation error", details: error.issues }, { status: 400 })
        }
        console.error("Error creating banner:", error)
        return NextResponse.json({ error: "Failed to create banner" }, { status: 500 })
    }
}
