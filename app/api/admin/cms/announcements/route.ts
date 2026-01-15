import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"
import { z } from "zod"

const announcementSchema = z.object({
    title: z.string().min(1, "Title is required"),
    message: z.string().min(1, "Message is required"),
    type: z.enum(["info", "warning", "success", "error"]),
    position: z.enum(["navbar", "homepage_hero", "global_banner"]),
    isActive: z.boolean().default(true),
    isDismissible: z.boolean().default(true),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    targetRoles: z.string().default("USER,PRO,ORGANIZER,ADMIN"),
})

// GET /api/admin/cms/announcements - List all announcements
export async function GET() {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        const announcements = await prisma.announcement.findMany({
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
                { createdAt: "desc" }
            ]
        })

        return NextResponse.json({ announcements })
    } catch (error) {
        console.error("Error fetching announcements:", error)
        return NextResponse.json({ error: "Failed to fetch announcements" }, { status: 500 })
    }
}

// POST /api/admin/cms/announcements - Create new announcement
export async function POST(request: Request) {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        const body = await request.json()
        const validatedData = announcementSchema.parse(body)

        const announcement = await prisma.announcement.create({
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

        return NextResponse.json({ announcement }, { status: 201 })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: "Validation error", details: error.issues }, { status: 400 })
        }
        console.error("Error creating announcement:", error)
        return NextResponse.json({ error: "Failed to create announcement" }, { status: 500 })
    }
}
