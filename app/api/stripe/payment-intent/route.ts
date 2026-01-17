import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { bookingId } = body;

        const booking = await prisma.booking.findUnique({
            where: { id: bookingId },
            include: { service: true }
        });

        if (!booking) return new NextResponse("Booking not found", { status: 404 });

        // Get Professional's Stripe Account ID
        const professionalProfile = await prisma.tangoProfile.findUnique({
            where: { userId: booking.service.userId }
        });

        if (!professionalProfile?.stripeConnectAccountId) {
            return new NextResponse("Professional not set up for payments", { status: 400 });
        }

        // Calculate Application Fee (e.g., 10%)
        // Amount should be in cents
        // Price is stored as float (e.g., 50.00), convert to cents => 5000
        const amount = Math.round((booking.service.price || 0) * 100);
        const applicationFeeAmount = Math.round(amount * 0.10);

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: booking.service.currency.toLowerCase(),
            payment_method_types: ["card"],
            application_fee_amount: applicationFeeAmount,
            transfer_data: {
                destination: professionalProfile.stripeConnectAccountId,
            },
            metadata: {
                bookingId: booking.id,
                serviceId: booking.serviceId,
                payerId: session.user.id
            }
        });

        return NextResponse.json({
            clientSecret: paymentIntent.client_secret,
            id: paymentIntent.id
        });

    } catch (error: any) {
        console.error("[PAYMENT_INTENT]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
