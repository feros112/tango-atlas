import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    const body = await req.text();
    const headersList = await headers();
    const signature = headersList.get("Stripe-Signature") as string;
    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    if (event.type === "checkout.session.completed") {
        if (session.metadata?.userId) {
            await prisma.user.update({
                where: { id: session.metadata.userId },
                data: {
                    stripeCustomerId: session.customer as string,
                    subscriptionTier: "PRO",
                }
            });
            console.log(`[STRIPE] User ${session.metadata.userId} upgraded to PRO`);
        }
    }

    if (event.type === "customer.subscription.deleted") {
        const subscription = event.data.object as Stripe.Subscription;
        const user = await prisma.user.findUnique({
            where: { stripeCustomerId: subscription.customer as string }
        });

        if (user) {
            await prisma.user.update({
                where: { id: user.id },
                data: { subscriptionTier: "FREE" }
            });
            console.log(`[STRIPE] User ${user.email} downgraded to FREE`);
        }
    }

    return new NextResponse("Webhook Received", { status: 200 });
}
