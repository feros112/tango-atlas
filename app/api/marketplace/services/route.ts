import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const serviceSchema = z.object({
    category: z.string().min(1),
    title: z.string().min(3),
    description: z.string().optional(),
    price: z.number().optional(),
    currency: z.string().default("USD"),
    location: z.string().optional(),
});

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const category = searchParams.get("category");
        const cityId = searchParams.get("cityId");

        const services = await prisma.service.findMany({
            where: {
                isActive: true,
                ...(category ? { category } : {}),
                ...(cityId ? { user: { tangoProfile: { cityId } } } : {}),
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        image: true,
                        subscriptionTier: true,
                        tangoProfile: {
                            select: {
                                city: true,
                                isVerified: true,
                            }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json(services);
    } catch (error) {
        console.error("Marketplace GET error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        // Logic check: only ORGANIZER, PRO or verified PROFESIONAL (future) can list services?
        // For now, let's allow PRO and ORGANIZER to list services as part of their value.
        // Or if we have a role system, check for 'PROFESSIONAL'.

        const body = await req.json();
        const validated = serviceSchema.parse(body);

        const service = await prisma.service.create({
            data: {
                ...validated,
                userId: session.user.id,
            }
        });

        return NextResponse.json(service);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        console.error("Marketplace POST error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
