import { TangoProfile } from "@prisma/client";

// Define strict types for our matching logic
// Since we removed Enums from Prisma, we define them here to ensure type safety in logic
type Role = "LEADER" | "FOLLOWER" | "BOTH";
type Level = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "PRO";

interface ScoredProfile extends TangoProfile {
    matchScore: number;
    matchDetails: {
        roleScore: number;
        styleScore: number;
        levelScore: number;
    };
}

const LEVEL_VALUES: Record<string, number> = {
    "BEGINNER": 1,
    "INTERMEDIATE": 2,
    "ADVANCED": 3,
    "PRO": 4
};

export class MatchEngine {

    static calculateScore(me: TangoProfile, candidate: TangoProfile): number {
        let score = 0;

        // 1. Role Score (+50)
        // If I am X, I look for Y. Does candidate provide Y?
        // Simplified: Role Compatibility check
        // "I am Leader" looking for "Follower". Candidate "matches" if they are "Follower" or "Both".
        const roleCompatible = MatchEngine.checkRoleCompatibility(me, candidate);
        if (roleCompatible) score += 50;

        // 2. Style Score (+10 per match)
        const myStyles = me.styles.split(",").map((s: string) => s.trim());
        const theirStyles = candidate.styles.split(",").map((s: string) => s.trim());
        const sharedStyles = myStyles.filter((s: string) => theirStyles.includes(s));
        score += (sharedStyles.length * 10);

        // 3. Level Score (+20 Exact, +10 Adjacent)
        const levelScore = MatchEngine.getLevelScore(me.level, candidate.level);
        score += levelScore;

        return score;
    }

    private static checkRoleCompatibility(me: TangoProfile, candidate: TangoProfile): boolean {
        const myRole = me.iAm as Role;
        const myPreference = me.lookingFor as Role;

        // If I look for BOTH, anyone is fine (except maybe strict same-role if I don't want that, but let's assume inclusive)
        if (myPreference === "BOTH") return true;

        // If I look for FOLLOWER, Candidate must be FOLLOWER or BOTH
        if (myPreference === "FOLLOWER") {
            return candidate.iAm === "FOLLOWER" || candidate.iAm === "BOTH";
        }

        // If I look for LEADER, Candidate must be LEADER or BOTH
        if (myPreference === "LEADER") {
            return candidate.iAm === "LEADER" || candidate.iAm === "BOTH";
        }

        return false;
    }

    private static getLevelScore(myLevelStr: string, theirLevelStr: string): number {
        const myVal = LEVEL_VALUES[myLevelStr] || 0;
        const theirVal = LEVEL_VALUES[theirLevelStr] || 0;

        const diff = Math.abs(myVal - theirVal);

        if (diff === 0) return 20; // Exact match
        if (diff === 1) return 10; // Adjacent
        return 0; // Too far apart
    }

    static sortCandidates(me: TangoProfile, candidates: TangoProfile[]): ScoredProfile[] {
        return candidates
            .map(c => {
                const score = this.calculateScore(me, c);
                // We can expose details if needed for UI "Why this match?"
                return {
                    ...c,
                    matchScore: score,
                    matchDetails: {
                        roleScore: this.checkRoleCompatibility(me, c) ? 50 : 0,
                        styleScore: 0, // Simplified for return, logic is in calc
                        levelScore: this.getLevelScore(me.level, c.level)
                    }
                };
            })
            .sort((a, b) => b.matchScore - a.matchScore);
    }
}
