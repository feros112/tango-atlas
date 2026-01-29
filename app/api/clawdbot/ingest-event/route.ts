import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Clawdbot Ingest Schema
 * Designed to receive event data from n8n scraping/AI workflows.
 */
const clawdbotEventSchema = z.object({
    title: z.string().min(5),
    type: z.string(), // Milonga, Class, Festival, etc.
    startsAt: z.string().datetime(),
    endsAt: z.string().datetime().optional(),
    description: z.string().optional(),
    cityId: z.string().uuid().optional(),
    venueName: z.string().optional(),
    venueAddress: z.string().optional(),
    externalUrl: z.string().url().optional(),
    sourceMetadata: z.record(z.any()).optional(), // original post URL, scraper info, etc.
});

/**
 * POST /api/clawdbot/ingest-event
 * Secure endpoint for n8n to push discovered events.
 * Requires STAFF or ADMIN role (the n8n service should use an admin bearer token).
 */
export async function POST(req: Request) {
    const user = await checkRole(["STAFF", "ADMIN"]);
    if (!user) return forbidden();

    try {
        const body = await req.json();
        const data = clawdbotEventSchema.parse(body);

        // Optional: Look up or create venue based on name/address for better data quality
        let venueId = null;
        if (data.venueName) {
            const venue = await prisma.venue.findFirst({
                where: { name: data.venueName, cityId: data.cityId }
            });
            venueId = venue?.id;
        }

        const event = await prisma.event.create({
            data: {
                title: data.title,
                type: data.type,
                startsAt: new Date(data.startsAt),
                endsAt: data.endsAt ? new Date(data.endsAt) : null,
                description: data.description,
                cityId: data.cityId,
                venueId: venueId,
                externalUrl: data.externalUrl,
                status: "PENDING_REVIEW", // Always review AI-ingested data
                createdBy: user.id, // Track that the ingest bot (via admin account) created it
            }
        });

        // Audit Log entry for Clawdbot action
        await prisma.auditLog.create({
            data: {
                actorId: user.id,
                action: "CLAWDBOT_INGEST_EVENT",
                entityType: "EVENT",
                entityId: event.id,
                metadata: JSON.stringify({
                    source: data.externalUrl || "Unknown",
                    aiAugmented: true
                })
            }
        });

        return NextResponse.json({
            success: true,
            eventId: event.id,
            message: "Event ingested and pending review"
        }, { status: 201 });

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.errors }, { status: 400 });
        }
        console.error("Clawdbot Ingest error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
