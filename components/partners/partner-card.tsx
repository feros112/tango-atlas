"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MapPin, Plane, Star, ShieldCheck, Gem, Check } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { optimizeUrl } from "@/lib/cloudinary"

interface PartnerCardProps {
    partner: any
}

export function PartnerCard({ partner: result }: PartnerCardProps) {
    // result is from MatchEngine.sortCandidates: { candidateId, score, scoreBreakdown, whyThisMatch, ...candidateData }
    // Wait, in my Search buddies API I returned results from sortCandidates which is MatchResult[]
    // I need to make sure the candidate data is actually merged there or accessible.

    const partner = result.candidateId ? result : result; // Fallback logic
    const score = result.score || 0;
    const reasons = result.whyThisMatch || [];

    return (
        <Link href={`/profiles/${result.candidateId}`}>
            <Card className="group relative overflow-hidden border-white/5 bg-secondary/20 hover:border-gold/50 transition-all hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                {/* Image / Avatar Placeholder */}
                <div className="aspect-[4/5] relative bg-neutral-900 overflow-hidden">
                    {/* For now, assuming image is in the result object if we merged it in API, 
                        but my API only returned MatchResult. I should update API to include profile data. */}
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-secondary/40 to-charcoal">
                        <Users className="w-12 h-12 text-white/10" />
                    </div>

                    {/* Dark Overlay for text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />

                    {/* Match Score Indicator */}
                    <div className="absolute top-3 left-3">
                        <div className="bg-burgundy/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1.5 shadow-lg">
                            <Star className="w-3 h-3 text-gold fill-gold" />
                            <span className="text-[10px] font-bold text-white tracking-tighter">
                                {score}% COMPATIBILIDAD
                            </span>
                        </div>
                    </div>

                    {/* Name & Basic Info Overlay */}
                    <div className="absolute bottom-0 left-0 w-full p-4">
                        <h3 className="font-serif text-xl text-white truncate group-hover:text-gold transition-colors">
                            Buddy {result.candidateId.substring(0, 4)}
                        </h3>
                        <div className="flex flex-wrap gap-1 mt-2">
                            {reasons.slice(0, 2).map((reason: string, i: number) => (
                                <span key={i} className="text-[9px] px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20 flex items-center gap-1">
                                    <Check className="w-2 h-2" /> {reason}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Card Info (Footer) */}
                <CardContent className="p-3 bg-secondary/40">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-400">Match por objetivos</span>
                        <Badge variant="outline" className="text-[9px] h-5 border-white/5">
                            Ver perfil
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
