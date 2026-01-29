import { checkRole, forbidden } from "@/lib/rbac";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const clawdbotSafetySchema = z.object({
    targetUserId: z.string().uuid(),
    scanType: z.enum(["PROFILE_VERIFICATION", "CHAT_ANOMALY", "SCAM_DETECTION"]),
    riskScore: z.number().min(0).max(100),
    findings: z.string(),
    actionTaken: z.string().optional(),
});

/**
 * POST /api/clawdbot/safety-report
 * Allows the n8n safety agent to report suspicious patterns or verified profiles.
 */
export async function POST(req: Request) {
    const user = await checkRole(["STAFF", "ADMIN"]);
    if (!user) return forbidden();

    try {
        const body = await req.json();
        const data = clawdbotSafetySchema.parse(body);

        // Create an audit log for the safety discovery
        const log = await prisma.auditLog.create({
            data: {
                actorId: user.id,
                action: `CLAWDBOT_SAFETY_${data.scanType}`,
                entityType: "USER",
                entityId: data.targetUserId,
                metadata: JSON.stringify({
                    riskScore: data.riskScore,
                    findings: data.findings,
                    actionTaken: data.actionTaken
                })
            }
        });

        // If risk is extremely high, we could auto-flag for moderation
        if (data.riskScore > 80) {
            await prisma.report.create({
                data: {
                    reporterId: user.id, // Reported by the Clawdbot Admin User
                    reportedUserId: data.targetUserId,
                    reason: `AUTO_FLAG: ${data.scanType}`,
                    details: `High Risk Score (${data.riskScore}%). Findings: ${data.findings}`,
                    status: "PENDING_REVIEW"
                }
            });
        }

        return NextResponse.json({
            success: true,
            logId: log.id,
            flagged: data.riskScore > 80
        });

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.errors }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
