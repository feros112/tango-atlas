import { TangoProfile, UserMobility, UserGoal, UserStyle, User, AvailabilitySlot } from "@prisma/client";

// Extended profile type for the matching engine
export interface FullProfile extends TangoProfile {
    user: User & {
        mobility: UserMobility | null;
        goals: UserGoal[];
        stylesList: UserStyle[];
        availabilitySlots: AvailabilitySlot[];
    };
}

export interface MatchResult {
    candidateId: string;
    score: number;
    scoreBreakdown: {
        role: number;
        level: number;
        styles: number;
        goals: number;
        availability: number;
        mobility: number;
        social: number;
        bonus: number;
    };
    whyThisMatch: string[];
    // Basic candidate info for cards
    name: string;
    image: string | null;
    role: string;
    level: string;
}

const LEVEL_VALUES: Record<string, number> = {
    "BEGINNER": 1,
    "INTERMEDIATE": 2,
    "ADVANCED": 3,
    "PRO": 4
};

export class MatchEngine {
    static calculateScore(me: FullProfile, candidate: FullProfile): MatchResult {
        const breakdown = {
            role: 0,
            level: 0,
            styles: 0,
            goals: 0,
            availability: 0,
            mobility: 0,
            social: 0,
            bonus: 0
        };
        const whyThisMatch: string[] = [];

        // 1. Role Score (25)
        // Values: LEADER, FOLLOWER, BOTH
        const myRole = me.iAm;
        const myPref = me.lookingFor;
        const theirRole = candidate.iAm;
        const theirPref = candidate.lookingFor;

        if (myPref === theirRole && theirPref === myRole) {
            breakdown.role = 25;
            whyThisMatch.push("Roles complementarios exactos");
        } else if ((myRole === "BOTH" || theirRole === "BOTH") && (myPref === "BOTH" || theirPref === "BOTH")) {
            breakdown.role = 20; // High compatibility with 'Both'
            whyThisMatch.push("Roles versátiles compatibles");
        } else if (myPref === "BOTH" || theirPref === "BOTH") {
            breakdown.role = 15;
            whyThisMatch.push("Flexibilidad de roles");
        }

        // 2. Level Score (15)
        const myLevel = LEVEL_VALUES[me.level] || 0;
        const theirLevel = LEVEL_VALUES[candidate.level] || 0;
        const levelDiff = Math.abs(myLevel - theirLevel);

        if (levelDiff === 0) {
            breakdown.level = 15;
            whyThisMatch.push("Nivel de baile idéntico");
        } else if (levelDiff === 1) {
            breakdown.level = 10;
            whyThisMatch.push("Niveles cercanos y compatibles");
        }

        // 3. Styles Score (10)
        // Use stylesList if available, fallback to comma separated string
        const myStyles = me.user.stylesList.length > 0
            ? me.user.stylesList.map(s => s.style)
            : me.styles.split(",").map(s => s.trim()).filter(Boolean);

        const theirStyles = candidate.user.stylesList.length > 0
            ? candidate.user.stylesList.map(s => s.style)
            : candidate.styles.split(",").map(s => s.trim()).filter(Boolean);

        const commonStyles = myStyles.filter(s => theirStyles.includes(s));
        if (commonStyles.length >= 2) {
            breakdown.styles = 10;
            whyThisMatch.push(`Coinciden en ${commonStyles.length} estilos: ${commonStyles.slice(0, 3).join(", ")}`);
        } else if (commonStyles.length === 1) {
            breakdown.styles = 5;
            whyThisMatch.push(`Estilo compartido: ${commonStyles[0]}`);
        }

        // 4. Goals Score (15)
        const myGoals = me.user.goals.map(g => g.goal);
        const theirGoals = candidate.user.goals.map(g => g.goal);
        const commonGoals = myGoals.filter(g => theirGoals.includes(g));

        if (commonGoals.length >= 3) {
            breakdown.goals = 15;
            whyThisMatch.push(`Objetivos comunes: ${commonGoals.slice(0, 3).join(", ")}`);
        } else if (commonGoals.length > 0) {
            breakdown.goals = 8;
            whyThisMatch.push("Comparten algunos objetivos de tango");
        }

        // 5. Availability Score (10)
        // Compare slots (day and time range overlap)
        const availabilityMatch = this.checkAvailabilityOverlap(me.user.availabilitySlots, candidate.user.availabilitySlots);
        if (availabilityMatch >= 2) {
            breakdown.availability = 10;
            whyThisMatch.push("Alta coincidencia de horarios");
        } else if (availabilityMatch === 1) {
            breakdown.availability = 5;
            whyThisMatch.push("Coincidencia parcial de horarios");
        }

        // 6. Mobility Score (15)
        const myMob = me.user.mobility;
        const theirMob = candidate.user.mobility;

        if (myMob?.willingInternational && theirMob?.willingInternational) {
            breakdown.mobility = 15;
            whyThisMatch.push("Ambos disponibles para viajar internacionalmente");
        } else if ((myMob?.willingNational || myMob?.willingLocal) && (theirMob?.willingNational || theirMob?.willingLocal)) {
            breakdown.mobility = 10;
            whyThisMatch.push("Disponibilidad de viaje compatible");
        }

        // 7. Social Code / Pista Code (5)
        const myCode = me.pistaCode.split(",").map(c => c.trim()).filter(Boolean);
        const theirCode = candidate.pistaCode.split(",").map(c => c.trim()).filter(Boolean);
        const commonCode = myCode.filter(c => theirCode.includes(c));

        if (commonCode.length >= 2) {
            breakdown.social = 5;
            whyThisMatch.push("Gran afinidad en códigos de pista");
        } else if (commonCode.length === 1) {
            breakdown.social = 3;
            whyThisMatch.push("Códigos de baile similares");
        }

        // 8. Bonus (5)
        // Language match (+2)
        const myLangs = me.languages.split(",").map(l => l.trim()).filter(Boolean);
        const theirLangs = candidate.languages.split(",").map(l => l.trim()).filter(Boolean);
        if (myLangs.some(l => theirLangs.includes(l))) {
            breakdown.bonus += 2;
        }

        // Verification match (+3)
        if (candidate.isVerified) {
            breakdown.bonus += 3;
            whyThisMatch.push("Perfil verificado (Sello de Confianza)");
        }

        const totalScore = Object.values(breakdown).reduce((a, b) => a + b, 0);

        return {
            candidateId: candidate.userId,
            score: Math.min(100, totalScore),
            scoreBreakdown: breakdown,
            whyThisMatch,
            name: candidate.user.name || "",
            image: candidate.user.image,
            role: candidate.iAm,
            level: candidate.level
        };
    }

    private static checkAvailabilityOverlap(mySlots: AvailabilitySlot[], theirSlots: AvailabilitySlot[]): number {
        let matches = 0;
        for (const mySlot of mySlots) {
            for (const theirSlot of theirSlots) {
                if (mySlot.dayOfWeek === theirSlot.dayOfWeek) {
                    // Simple overlap check (needs proper time range logic if not using fixed slots)
                    // For now, assume if they have the same day, we check if times are roughly same
                    // In a simpler system, slots might be strings like "MON_MORNING"
                    matches++;
                }
            }
        }
        return matches;
    }

    static sortCandidates(me: FullProfile, candidates: FullProfile[]): MatchResult[] {
        return candidates
            .map(c => this.calculateScore(me, c))
            .sort((a, b) => b.score - a.score);
    }
}
