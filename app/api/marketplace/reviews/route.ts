import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { bookingId, rating, comment } = body;

        if (!bookingId || !rating) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        // 1. Verify Booking ownership and consistency
        const booking = await prisma.booking.findUnique({
            where: { id: bookingId },
            include: { review: true }
        });

        if (!booking) {
            return new NextResponse("Booking not found", { status: 404 });
        }

        if (booking.userId !== session.user.id) {
            return new NextResponse("Unauthorized booking access", { status: 403 });
        }

        if (booking.review) {
            return new NextResponse("Review already exists for this booking", { status: 409 });
        }

        // Optional: Enforce status check (e.g. only COMPLETE or CONFIRMED bookings)
        // if (booking.status !== "COMPLETED") ...

        // 2. Create Review
        const review = await prisma.review.create({
            data: {
                rating: Number(rating),
                comment,
                bookingId: booking.id,
                serviceId: booking.serviceId,
                authorId: session.user.id
            }
        });

        return NextResponse.json(review);

    } catch (error) {
        console.error("[REVIEWS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
