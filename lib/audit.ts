import { prisma } from "@/lib/db";

export async function logAudit({
    actorId,
    action,
    entityType,
    entityId,
    metadata = {}
}: {
    actorId: string;
    action: string;
    entityType: string;
    entityId?: string;
    metadata?: Record<string, any>;
}) {
    try {
        await prisma.auditLog.create({
            data: {
                actorId,
                action,
                entityType,
                entityId,
                metadata: JSON.stringify(metadata)
            }
        });
    } catch (error) {
        console.error("Failed to write audit log:", error);
        // We don't throw here to avoid failing the main action if logging fails
    }
}
