import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET: Get my styles
export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const styles = await prisma.userStyle.findMany({
        where: { userId: session.user.id }
    });

    return NextResponse.json({ styles: styles.map(s => s.style) });
}

// PUT: Replace my styles
export async function PUT(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { styles } = body; // Array of strings

        await prisma.$transaction([
            prisma.userStyle.deleteMany({ where: { userId: session.user.id } }),
            prisma.userStyle.createMany({
                data: styles.map((s: string) => ({ userId: session.user.id, style: s }))
            })
        ]);

        return NextResponse.json({ styles });
    } catch (error) {
        console.error("Styles error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
