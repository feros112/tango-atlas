import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        const service = await prisma.service.findUnique({
            where: { id },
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
                                bio: true,
                            }
                        }
                    }
                },
                reviews: {
                    orderBy: { createdAt: "desc" },
                    include: {
                        author: {
                            select: { name: true, image: true }
                        }
                    }
                }
            }
        });

        if (!service) {
            return NextResponse.json({ error: "Service not found" }, { status: 404 });
        }

        return NextResponse.json(service);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
