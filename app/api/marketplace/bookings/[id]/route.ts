import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { status } = body; // CONFIRMED or REJECTED

        if (!["CONFIRMED", "REJECTED"].includes(status)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        // Find booking and ensure the current user is the provider
        const booking = await prisma.booking.findUnique({
            where: { id },
            include: { service: true }
        });

        if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        if (booking.service.userId !== session.user.id) {
            return NextResponse.json({ error: "Access denied" }, { status: 403 });
        }

        const updated = await prisma.booking.update({
            where: { id },
            data: { status }
        });

        // Trigger Notification
        try {
            await prisma.notification.create({
                data: {
                    userId: booking.userId,
                    type: "BOOKING_UPDATE",
                    title: status === "CONFIRMED" ? "¡Reserva Confirmada!" : "Reserva Rechazada",
                    content: `Tu reserva para "${booking.service.title}" ha sido ${status === "CONFIRMED" ? "confirmada" : "rechazada"} por el profesional.`,
                    metadata: JSON.stringify({ bookingId: id, serviceId: booking.serviceId })
                }
            });
        } catch (notifyError) {
            console.error("Failed to send booking notification:", notifyError);
        }

        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
