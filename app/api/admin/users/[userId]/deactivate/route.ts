import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    const admin = await checkRole(["ADMIN"]);
    if (!admin) return forbidden();

    const { userId } = await params;

    try {
        const body = await req.json();
        const { isActive } = body;

        const user = await prisma.user.update({
            where: { id: userId },
            data: { isActive }
        });

        return NextResponse.json(user);
    } catch (error) {
        console.error("User deactivate error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
