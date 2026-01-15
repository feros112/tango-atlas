import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const blockSchema = z.object({
    blockedId: z.string().min(1)
});

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { blockedId } = await blockSchema.parseAsync(body);

        if (blockedId === session.user.id) {
            return NextResponse.json({ error: "Cannot block yourself" }, { status: 400 });
        }

        // Upsert block to avoid errors on duplicates
        const block = await prisma.block.upsert({
            where: {
                blockerId_blockedId: {
                    blockerId: session.user.id,
                    blockedId: blockedId
                }
            },
            update: {},
            create: {
                blockerId: session.user.id,
                blockedId: blockedId
            }
        });

        return NextResponse.json({ success: true, block });

    } catch (e: any) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
