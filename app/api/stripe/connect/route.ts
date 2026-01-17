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

        const profile = await prisma.tangoProfile.findUnique({
            where: { userId: session.user.id }
        });

        if (!profile) return new NextResponse("Profile not found", { status: 404 });

        // If already has an account, return a login link
        if (profile.stripeConnectAccountId) {
            const loginLink = await stripe.accounts.createLoginLink(
                profile.stripeConnectAccountId
            );
            return NextResponse.json({ url: loginLink.url });
        }

        // Create a new Express account
        const account = await stripe.accounts.create({
            type: "express",
            email: session.user.email,
            country: "US", // MVP: Default to US or handle dynamically
            capabilities: {
                card_payments: { requested: true },
                transfers: { requested: true },
            },
        });

        // Save account ID
        await prisma.tangoProfile.update({
            where: { userId: session.user.id },
            data: { stripeConnectAccountId: account.id }
        });

        // Create account link for onboarding
        const accountLink = await stripe.accountLinks.create({
            account: account.id,
            refresh_url: `${process.env.NEXTAUTH_URL}/me/settings?stripe_refresh=true`,
            return_url: `${process.env.NEXTAUTH_URL}/me/settings?stripe_success=true`,
            type: "account_onboarding",
        });

        return NextResponse.json({ url: accountLink.url });

    } catch (error: any) {
        console.error("[STRIPE_CONNECT]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
