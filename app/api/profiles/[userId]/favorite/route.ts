import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { userId } = await params;
        const followerId = session.user.id;
        const followingId = userId;

        if (followerId === followingId) {
            return NextResponse.json({ error: "No puedes guardarte a ti mismo como favorito." }, { status: 400 });
        }

        // Toggle logic
        const existing = await prisma.userFavorite.findUnique({
            where: {
                followerId_followingId: { followerId, followingId }
            }
        });

        if (existing) {
            await prisma.userFavorite.delete({
                where: {
                    followerId_followingId: { followerId, followingId }
                }
            });
            return NextResponse.json({ favorited: false });
        } else {
            await prisma.userFavorite.create({
                data: { followerId, followingId }
            });
            return NextResponse.json({ favorited: true });
        }
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function GET(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ favorited: false });

        const { userId } = await params;
        const existing = await prisma.userFavorite.findUnique({
            where: {
                followerId_followingId: {
                    followerId: session.user.id,
                    followingId: userId
                }
            }
        });

        return NextResponse.json({ favorited: !!existing });
    } catch (error) {
        return NextResponse.json({ favorited: false });
    }
}
