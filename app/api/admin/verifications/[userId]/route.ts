import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const actionSchema = z.object({
    action: z.enum(["APPROVE", "REJECT"]),
    reason: z.string().optional()
});

export async function PATCH(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const session = await auth();
        // @ts-ignore
        if (!session?.user?.id || (session?.user?.role !== "ADMIN" && session?.user?.role !== "STAFF")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { userId } = await params;
        const body = await req.json();
        const { action, reason } = actionSchema.parse(body);

        const newStatus = action === "APPROVE" ? "VERIFIED" : "REJECTED";

        const updatedProfile = await prisma.tangoProfile.update({
            where: { userId },
            data: { verificationStatus: newStatus },
            include: {
                user: { select: { name: true, email: true } }
            }
        });

        // Create audit log
        await prisma.auditLog.create({
            data: {
                actorId: session.user.id,
                action: `VERIFICATION_${action}`,
                entityType: "TangoProfile",
                entityId: userId,
                metadata: JSON.stringify({ reason: reason || "No reason provided", newStatus })
            }
        });

        // Send notification to applicant
        try {
            await prisma.notification.create({
                data: {
                    userId,
                    type: "VERIFICATION_UPDATE",
                    title: action === "APPROVE" ? "¡Verificación Aprobada!" : "Verificación Rechazada",
                    content: action === "APPROVE"
                        ? "Tu solicitud de verificación profesional ha sido aprobada. Ahora tienes el badge de 'Tango Professional'."
                        : `Tu solicitud de verificación profesional ha sido rechazada. ${reason ? `Razón: ${reason}` : "Por favor, revisa tu información y vuelve a intentarlo."}`,
                    metadata: JSON.stringify({ action, reason })
                }
            });
        } catch (notifyError) {
            console.error("Failed to send verification notification:", notifyError);
        }

        return NextResponse.json(updatedProfile);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
        }
        console.error("Admin Verification PATCH error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
