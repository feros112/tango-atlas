import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"
import { z } from "zod"

const announcementUpdateSchema = z.object({
    title: z.string().min(1).optional(),
    message: z.string().min(1).optional(),
    type: z.enum(["info", "warning", "success", "error"]).optional(),
    position: z.enum(["navbar", "homepage_hero", "global_banner"]).optional(),
    isActive: z.boolean().optional(),
    isDismissible: z.boolean().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    targetRoles: z.string().optional(),
})

// GET /api/admin/cms/announcements/[id]
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        const announcement = await prisma.announcement.findUnique({
            where: { id },
            include: {
                creator: {
                    select: {
                        name: true,
                        email: true,
                    }
                }
            }
        })

        if (!announcement) {
            return NextResponse.json({ error: "Announcement not found" }, { status: 404 })
        }

        return NextResponse.json({ announcement })
    } catch (error) {
        console.error("Error fetching announcement:", error)
        return NextResponse.json({ error: "Failed to fetch announcement" }, { status: 500 })
    }
}

// PATCH /api/admin/cms/announcements/[id]
export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        const body = await request.json()
        const validatedData = announcementUpdateSchema.parse(body)

        const updateData: any = { ...validatedData }
        if (validatedData.startDate) {
            updateData.startDate = new Date(validatedData.startDate)
        }
        if (validatedData.endDate) {
            updateData.endDate = new Date(validatedData.endDate)
        }

        const announcement = await prisma.announcement.update({
            where: { id },
            data: updateData,
            include: {
                creator: {
                    select: {
                        name: true,
                        email: true,
                    }
                }
            }
        })

        return NextResponse.json({ announcement })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: "Validation error", details: error.errors }, { status: 400 })
        }
        console.error("Error updating announcement:", error)
        return NextResponse.json({ error: "Failed to update announcement" }, { status: 500 })
    }
}

// DELETE /api/admin/cms/announcements/[id]
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    try {
        await prisma.announcement.delete({
            where: { id }
        })

        return NextResponse.json({ message: "Announcement deleted successfully" })
    } catch (error) {
        console.error("Error deleting announcement:", error)
        return NextResponse.json({ error: "Failed to delete announcement" }, { status: 500 })
    }
}
