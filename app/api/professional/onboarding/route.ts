import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const professionalSchema = z.object({
    professionalRoles: z.array(z.string()).min(1, "Selecciona al menos un rol"),
    professionalBio: z.string().min(20, "Cuéntanos un poco más sobre tu experiencia profesional"),
    verificationDocument: z.string().url("Proporciona un link válido a tu portfolio, web o documento").optional(),
});

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const validated = professionalSchema.parse(body);

        const updatedProfile = await prisma.tangoProfile.update({
            where: { userId: session.user.id },
            data: {
                professionalRoles: validated.professionalRoles.join(","),
                professionalBio: validated.professionalBio,
                verificationDocument: validated.verificationDocument,
                verificationStatus: "PENDING", // Automatically set to pending for review
            }
        });

        // Audit Log
        await prisma.auditLog.create({
            data: {
                actorId: session.user.id,
                action: "PROFESSIONAL_VERIFICATION_REQUESTED",
                entityType: "TangoProfile",
                entityId: session.user.id,
                metadata: JSON.stringify({ roles: validated.professionalRoles })
            }
        });

        return NextResponse.json(updatedProfile);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
        }
        console.error("Professional Onboarding error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
