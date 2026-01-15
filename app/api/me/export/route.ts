import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const userId = session.user.id;

        // Fetch all user data
        const [
            user,
            profile,
            connections,
            messages,
            events,
            services,
            bookings,
            notifications,
            trips
        ] = await Promise.all([
            prisma.user.findUnique({
                where: { id: userId },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    role: true,
                    subscriptionTier: true,
                    createdAt: true,
                }
            }),
            prisma.tangoProfile.findUnique({
                where: { userId },
            }),
            prisma.connection.findMany({
                where: {
                    OR: [
                        { requesterId: userId },
                        { receiverId: userId }
                    ]
                },
                include: {
                    requester: {
                        select: { id: true, name: true, email: true }
                    },
                    receiver: {
                        select: { id: true, name: true, email: true }
                    }
                }
            }),
            prisma.message.findMany({
                where: {
                    OR: [
                        { senderId: userId },
                        { receiverId: userId }
                    ]
                },
                orderBy: { createdAt: "asc" }
            }),
            prisma.event.findMany({
                where: { organizerId: userId },
                include: { venue: true, city: true, country: true }
            }),
            prisma.service.findMany({
                where: { userId }
            }),
            prisma.booking.findMany({
                where: { userId }
            }),
            prisma.notification.findMany({
                where: { userId },
                orderBy: { createdAt: "desc" }
            }),
            prisma.tripPlan.findMany({
                where: { userId },
                include: { city: true, country: true }
            })
        ]);

        // Compile data export
        const dataExport = {
            exportDate: new Date().toISOString(),
            user,
            profile,
            connections: connections.map(conn => ({
                id: conn.id,
                status: conn.status,
                createdAt: conn.createdAt,
                connectedWith: conn.requesterId === userId ? conn.receiver : conn.requester
            })),
            messages: messages.map(msg => ({
                id: msg.id,
                body: msg.body,
                sentAt: msg.createdAt,
                sentBy: msg.senderId === userId ? "You" : "Other",
                read: msg.read
            })),
            events: events.map(event => ({
                id: event.id,
                title: event.title,
                description: event.description,
                venue: event.venue?.name,
                city: event.city?.name,
                startsAt: event.startsAt,
                createdAt: event.createdAt,
                status: event.status
            })),
            services,
            bookings: bookings.map(booking => ({
                id: booking.id,
                serviceId: booking.serviceId,
                status: booking.status,
                scheduledAt: booking.scheduledAt,
                createdAt: booking.createdAt
            })),
            notifications: notifications.map(notif => ({
                id: notif.id,
                type: notif.type,
                title: notif.title,
                content: notif.content,
                read: notif.read,
                createdAt: notif.createdAt
            })),
            trips: trips.map(trip => ({
                id: trip.id,
                city: trip.city?.name,
                country: trip.country?.name,
                startDate: trip.startDate,
                endDate: trip.endDate,
                createdAt: trip.createdAt
            }))
        };

        // Return as downloadable JSON
        return new NextResponse(JSON.stringify(dataExport, null, 2), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Content-Disposition': `attachment; filename="tangoatlas-data-export-${userId}-${Date.now()}.json"`
            }
        });

    } catch (error) {
        console.error("Data export error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
