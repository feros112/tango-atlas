import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const referenceSchema = z.object({
    content: z.string().min(10, "La referencia debe tener al menos 10 caracteres.").max(500),
    tags: z.array(z.string()).optional(),
    rating: z.number().min(1).max(5).optional(),
});

export async function GET(
    req: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    try {
        const { userId } = await params;
        const references = await prisma.reference.findMany({
            where: { toId: userId },
            include: {
                fromProfile: {
                    include: {
                        user: {
                            select: { name: true, image: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json(references);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(
    req: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { userId } = await params; // Targeted user id

        if (session.user.id === userId) {
            return NextResponse.json({ error: "No puedes darte una referencia a ti mismo." }, { status: 400 });
        }

        const body = await req.json();
        const data = await referenceSchema.parseAsync(body);

        const reference = await prisma.reference.create({
            data: {
                fromId: session.user.id,
                toId: userId,
                content: data.content,
                tags: data.tags?.join(",") || "",
                rating: data.rating,
            }
        });

        return NextResponse.json(reference);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
