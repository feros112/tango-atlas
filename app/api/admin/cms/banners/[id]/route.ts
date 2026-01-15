import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"
import { z } from "zod"

const bannerUpdateSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    imageUrl: z.string().url().optional(),
    ctaText: z.string().optional(),
    ctaLink: z.string().url().optional(),
    position: z.enum(["homepage_top", "homepage_middle", "sidebar"]).optional(),
    priority: z.number().int().optional(),
    isActive: z.boolean().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    targetRoles: z.string().optional(),
})

// GET /api/admin/cms/banners/[id] - Get single banner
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
        const banner = await prisma.banner.findUnique({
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

        if (!banner) {
            return NextResponse.json({ error: "Banner not found" }, { status: 404 })
        }

        return NextResponse.json({ banner })
    } catch (error) {
        console.error("Error fetching banner:", error)
        return NextResponse.json({ error: "Failed to fetch banner" }, { status: 500 })
    }
}

// PATCH /api/admin/cms/banners/[id] - Update banner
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
        const validatedData = bannerUpdateSchema.parse(body)

        const updateData: any = { ...validatedData }
        if (validatedData.startDate) {
            updateData.startDate = new Date(validatedData.startDate)
        }
        if (validatedData.endDate) {
            updateData.endDate = new Date(validatedData.endDate)
        }

        const banner = await prisma.banner.update({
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

        return NextResponse.json({ banner })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: "Validation error", details: error.errors }, { status: 400 })
        }
        console.error("Error updating banner:", error)
        return NextResponse.json({ error: "Failed to update banner" }, { status: 500 })
    }
}

// DELETE /api/admin/cms/banners/[id] - Delete banner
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
        await prisma.banner.delete({
            where: { id }
        })

        return NextResponse.json({ message: "Banner deleted successfully" })
    } catch (error) {
        console.error("Error deleting banner:", error)
        return NextResponse.json({ error: "Failed to delete banner" }, { status: 500 })
    }
}
