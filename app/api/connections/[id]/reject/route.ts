import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;

    try {
        const connection = await prisma.connection.findUnique({ where: { id } });
        if (!connection) return NextResponse.json({ error: "Not Found" }, { status: 404 });
        if (connection.receiverId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

        const updated = await prisma.connection.update({
            where: { id },
            data: { status: "REJECTED", respondedAt: new Date() }
        });

        return NextResponse.json(updated);
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
