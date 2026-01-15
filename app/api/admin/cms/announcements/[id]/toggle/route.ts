import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

// PATCH /api/admin/cms/announcements/[id]/toggle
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
        const currentAnnouncement = await prisma.announcement.findUnique({
            where: { id: params.id },
            select: { isActive: true }
        })

        if (!currentAnnouncement) {
            return NextResponse.json({ error: "Announcement not found" }, { status: 404 })
        }

        const announcement = await prisma.announcement.update({
            where: { id: params.id },
            data: { isActive: !currentAnnouncement.isActive },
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
        console.error("Error toggling announcement:", error)
        return NextResponse.json({ error: "Failed to toggle announcement" }, { status: 500 })
    }
}
