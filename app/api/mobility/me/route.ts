import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET: Get my mobility
export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const mobility = await prisma.userMobility.findUnique({
        where: { userId: session.user.id }
    });

    return NextResponse.json(mobility || {
        userId: session.user.id,
        willingLocal: true,
        willingNational: false,
        willingInternational: false,
        tripsVisibleToConnectionsOnly: false
    });
}

// PUT: Upsert my mobility
export async function PUT(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { willingLocal, willingNational, willingInternational, tripsVisibleToConnectionsOnly } = body;

        const mobility = await prisma.userMobility.upsert({
            where: { userId: session.user.id },
            update: {
                willingLocal,
                willingNational,
                willingInternational,
                tripsVisibleToConnectionsOnly,
            },
            create: {
                userId: session.user.id,
                willingLocal: willingLocal ?? true,
                willingNational: willingNational ?? false,
                willingInternational: willingInternational ?? false,
                tripsVisibleToConnectionsOnly: tripsVisibleToConnectionsOnly ?? false,
            }
        });

        return NextResponse.json(mobility);
    } catch (error) {
        console.error("Mobility error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
