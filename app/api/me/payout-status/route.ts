import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const profile = await prisma.tangoProfile.findUnique({
            where: { userId: session.user.id },
            select: { stripeConnectAccountId: true }
        });

        return NextResponse.json({
            isConnected: !!profile?.stripeConnectAccountId,
            stripeConnectAccountId: profile?.stripeConnectAccountId
        });

    } catch (error) {
        return new NextResponse("Internal Error", { status: 500 });
    }
}
