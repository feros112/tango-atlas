import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET: Get my tango profile
export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const profile = await prisma.tangoProfile.findUnique({
        where: { userId: session.user.id }
    });

    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    return NextResponse.json(profile);
}

// POST: Create my tango profile
export async function POST(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const existing = await prisma.tangoProfile.findUnique({ where: { userId: session.user.id } });
        if (existing) return NextResponse.json({ error: "Profile already exists" }, { status: 409 });

        const profile = await prisma.tangoProfile.create({
            data: {
                userId: session.user.id,
                ...body
            }
        });

        return NextResponse.json(profile, { status: 201 });
    } catch (error) {
        console.error("Profile create error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// PATCH: Update my tango profile
export async function PATCH(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const profile = await prisma.tangoProfile.update({
            where: { userId: session.user.id },
            data: body
        });

        return NextResponse.json(profile);
    } catch (error) {
        console.error("Profile update error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
