import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const session = await auth();

        if (!session || !session.user || !session.user.email) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { priceId } = body;

        // Ensure we have a valid priceId (In a real app, validate against allowed IDs)
        if (!priceId) {
            return new NextResponse("Price ID required", { status: 400 });
        }

        // 1. Check if user already has a Stripe Customer ID
        const user = await prisma.user.findUnique({
            where: { id: session.user.id }
        });

        let stripeCustomerId = user?.stripeCustomerId;

        // 2. If not, create a Stripe Customer
        if (!stripeCustomerId) {
            const customer = await stripe.customers.create({
                email: session.user.email,
                name: session.user.name || undefined,
                metadata: {
                    userId: session.user.id
                }
            });
            stripeCustomerId = customer.id;

            // Save to DB
            await prisma.user.update({
                where: { id: session.user.id },
                data: { stripeCustomerId }
            });
        }

        // 3. Create Checkout Session
        const checkoutSession = await stripe.checkout.sessions.create({
            customer: stripeCustomerId,
            mode: "subscription",
            payment_method_types: ["card"],
            line_items: [
                {
                    price: priceId,
                    quantity: 1
                }
            ],
            success_url: `${process.env.NEXTAUTH_URL}/me/settings?success=true`,
            cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
            metadata: {
                userId: session.user.id
            }
        });

        return NextResponse.json({ url: checkoutSession.url });

    } catch (error: any) {
        console.error("[STRIPE_CHECKOUT]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
