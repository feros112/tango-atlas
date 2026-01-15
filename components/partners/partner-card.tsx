"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MapPin, Plane, Star, ShieldCheck, Gem } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { optimizeUrl } from "@/lib/cloudinary"

interface PartnerCardProps {
    partner: any
}

export function PartnerCard({ partner }: PartnerCardProps) {
    const isVisitor = !!partner.currentTrip; // Simplified check
    const matchScore = partner.score || 0;

    return (
        <Link href={`/profiles/${partner.userId}`}>
            <Card className="group relative overflow-hidden border-white/5 bg-secondary/20 hover:border-gold/50 transition-all hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                {/* Image / Avatar Placeholder */}
                <div className="aspect-[4/5] relative bg-neutral-900 overflow-hidden">
                    {partner.user.image ? (
                        <img
                            src={optimizeUrl(partner.user.image, { width: 400, height: 500 })}
                            alt={partner.user.name}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-secondary/40 to-charcoal">
                            <Users className="w-12 h-12 text-white/10" />
                        </div>
                    )}

                    {/* Dark Overlay for text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />

                    {/* Badge: Local vs Visitor */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                        {isVisitor ? (
                            <Badge variant="gold" className="gap-1 animate-pulse">
                                <Plane className="w-3 h-3" /> Visitante
                            </Badge>
                        ) : (
                            <Badge variant="outline" className="gap-1 bg-charcoal/60 backdrop-blur-sm text-gray-300 border-white/10">
                                <MapPin className="w-3 h-3 text-gold" /> Residente
                            </Badge>
                        )}
                    </div>

                    {/* Match Score Indicator */}
                    <div className="absolute top-3 left-3">
                        <div className="bg-burgundy/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1.5 shadow-lg">
                            <Star className="w-3 h-3 text-gold fill-gold" />
                            <span className="text-[10px] font-bold text-white tracking-tighter">
                                {matchScore}% MATCH
                            </span>
                        </div>
                    </div>

                    {/* Name & Basic Info Overlay */}
                    <div className="absolute bottom-0 left-0 w-full p-4">
                        <div className="flex items-center gap-1.5 min-w-0">
                            <h3 className="font-serif text-xl text-white truncate group-hover:text-gold transition-colors">
                                {partner.user.name.split(' ')[0]}
                            </h3>
                            {partner.isVerified && (
                                <ShieldCheck className="w-4 h-4 text-gold fill-gold/10 flex-shrink-0" />
                            )}
                            {partner.user.subscriptionTier === "PRO" && (
                                <Gem className="w-3.5 h-3.5 text-burgundy animate-pulse flex-shrink-0" />
                            )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-bold tracking-widest text-burgundy uppercase">
                                {partner.iAm}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-white/20" />
                            <span className="text-[10px] font-medium text-gray-400">
                                {partner.level}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Card Info (Footer) */}
                <CardContent className="p-3 bg-secondary/40">
                    <div className="flex flex-wrap gap-1">
                        {partner.styles.split(',').slice(0, 2).map((style: string) => (
                            <span key={style} className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-gray-500 border border-white/5">
                                {style}
                            </span>
                        ))}
                        {partner.styles.split(',').length > 2 && (
                            <span className="text-[9px] px-2 py-0.5 text-gray-600">
                                +{partner.styles.split(',').length - 2}
                            </span>
                        )}
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
