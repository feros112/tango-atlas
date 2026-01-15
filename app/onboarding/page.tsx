import { OnboardingForm } from "@/components/onboarding/onboarding-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"

export default async function OnboardingPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    // Check if profile already exists
    const existingProfile = await prisma.tangoProfile.findUnique({
        where: { userId: session.user.id }
    });

    if (existingProfile) {
        redirect("/dashboard");
    }

    return (
        <div className="flex min-h-screen w-full items-center justify-center p-4 bg-charcoal font-sans">
            <Card className="mx-auto max-w-lg w-full border-white/5 bg-secondary/10 text-white shadow-2xl my-8">
                <CardHeader>
                    <CardTitle className="text-2xl font-serif text-center">Configura tu Perfil de Tango</CardTitle>
                    <CardDescription className="text-center text-gray-400">
                        Ayuda a la comunidad a conocer tu estilo y preferencias.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <OnboardingForm />
                </CardContent>
            </Card>
        </div>
    )
}
