import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await auth();
    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: {
            tangoProfile: true,
            mobility: true,
            goals: true,
            stylesList: true
        }
    });

    return NextResponse.json(user);
}

export async function PATCH(req: Request) {
    const session = await auth();
    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    // Filter allowed fields for security
    const { name, image } = body;

    const user = await prisma.user.update({
        where: { email: session.user.email },
        data: { name, image }
    });

    return NextResponse.json(user);
}
