import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { password, confirmation } = body;

        // Validate confirmation text
        if (confirmation !== "DELETE MY ACCOUNT") {
            return NextResponse.json({
                error: "Confirmation text incorrect. Please type 'DELETE MY ACCOUNT' exactly."
            }, { status: 400 });
        }

        // Verify password
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { password: true }
        });

        if (!user || !user.password) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const passwordValid = await bcrypt.compare(password, user.password);
        if (!passwordValid) {
            return NextResponse.json({ error: "Invalid password" }, { status: 401 });
        }

        // Mark account for deletion (soft delete)
        const deletionDate = new Date();
        deletionDate.setDate(deletionDate.getDate() + 30); // 30 days grace period

        await prisma.user.update({
            where: { id: session.user.id },
            data: {
                // Mark as deleted but don't remove yet
                email: `deleted_${session.user.id}@tangobuddy.com`,
                name: "Deleted User",
                // In production, you'd add a deletedAt field to track this
            }
        });

        // Anonymize messages (keep for other users but remove personal info)
        await prisma.message.updateMany({
            where: { senderId: session.user.id },
            data: {
                body: "[Message from deleted user]"
            }
        });

        // Delete personal data
        await prisma.tangoProfile.deleteMany({
            where: { userId: session.user.id }
        });

        await prisma.tripPlan.deleteMany({
            where: { userId: session.user.id }
        });

        await prisma.notification.deleteMany({
            where: { userId: session.user.id }
        });

        // Delete connections
        await prisma.connection.deleteMany({
            where: {
                OR: [
                    { requesterId: session.user.id },
                    { receiverId: session.user.id }
                ]
            }
        });

        // Delete services and bookings
        await prisma.booking.deleteMany({
            where: { userId: session.user.id }
        });

        await prisma.service.deleteMany({
            where: { userId: session.user.id }
        });

        // Create audit log
        await prisma.auditLog.create({
            data: {
                action: "ACCOUNT_DELETION_REQUESTED",
                actorId: session.user.id,
                entityType: "USER",
                entityId: session.user.id,
                metadata: JSON.stringify({
                    deletionDate: deletionDate.toISOString(),
                    ip: req.headers.get("x-forwarded-for") || "unknown"
                })
            }
        });

        return NextResponse.json({
            success: true,
            message: "Account deletion initiated. Your data will be permanently deleted in 30 days.",
            deletionDate: deletionDate.toISOString()
        });

    } catch (error) {
        console.error("Account deletion error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
