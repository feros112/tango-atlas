import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

// Define types locally since Enums are removed from SQLite schema
export type UserRole = "USER" | "STAFF" | "ADMIN";

export async function getCurrentUser() {
    const session = await auth();
    return session?.user;
}

export function unauthorized() {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function forbidden() {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

/**
 * Checks if the current user has one of the allowed roles.
 * Returns the user object if allowed, null otherwise.
 */
export async function checkRole(allowedRoles: UserRole[]) {
    const user = await getCurrentUser();
    if (!user) return null;
    // Assuming 'role' is added to the session user object (needs NextAuth callback config)
    // For now we cast, but in real implementation we ensure it in auth.ts
    const userRole = (user as any).role as UserRole;

    if (allowedRoles.includes(userRole)) {
        return user;
    }
    return null;
}
