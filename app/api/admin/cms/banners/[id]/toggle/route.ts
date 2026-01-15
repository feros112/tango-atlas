import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

// PATCH /api/admin/cms/banners/[id]/toggle - Toggle banner active status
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
        // Get current banner
        const currentBanner = await prisma.banner.findUnique({
            where: { id: params.id },
            select: { isActive: true }
        })

        if (!currentBanner) {
            return NextResponse.json({ error: "Banner not found" }, { status: 404 })
        }

        // Toggle the status
        const banner = await prisma.banner.update({
            where: { id: params.id },
            data: { isActive: !currentBanner.isActive },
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
        console.error("Error toggling banner:", error)
        return NextResponse.json({ error: "Failed to toggle banner" }, { status: 500 })
    }
}
