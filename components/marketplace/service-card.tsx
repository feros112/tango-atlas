"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShieldCheck, MapPin, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { optimizeUrl } from "@/lib/cloudinary"

interface ServiceCardProps {
    service: any
}

export function ServiceCard({ service }: ServiceCardProps) {
    const provider = service.user;

    return (
        <Card className="group relative overflow-hidden border-white/5 bg-secondary/20 hover:border-gold/30 transition-all hover:translate-y-[-4px]">
            {/* Category Badge */}
            <div className="absolute top-3 right-3 z-10">
                <Badge className="bg-burgundy text-white border-none text-[10px] uppercase font-bold px-2 py-0.5">
                    {service.category}
                </Badge>
            </div>

            <CardContent className="p-0">
                <div className="aspect-video relative overflow-hidden bg-neutral-900 border-b border-white/5">
                    {provider.image ? (
                        <img
                            src={optimizeUrl(provider.image, { width: 600, height: 400 })}
                            alt={service.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary/40 to-charcoal">
                            <Star className="w-12 h-12 text-white/5" />
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />

                    <div className="absolute bottom-3 left-4 right-4">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-2xl font-serif text-white">{service.price ? `${service.price} ${service.currency}` : "Consultar"}</span>
                        </div>
                    </div>
                </div>

                <div className="p-4 space-y-4">
                    <div>
                        <h3 className="text-lg font-serif text-white truncate group-hover:text-gold transition-colors">
                            {service.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                            <Link href={`/profiles/${provider.id}`} className="flex items-center gap-1.5 group/provider">
                                <span className="text-xs text-gray-400 group-hover/provider:text-white transition-colors">por {provider.name}</span>
                                {provider.tangoProfile?.isVerified && (
                                    <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                                )}
                            </Link>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed h-8">
                        {service.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <div className="flex items-center gap-3 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-gold" />
                                {service.location || provider.tangoProfile?.city?.name || "Global"}
                            </div>
                        </div>
                        <Button variant="gold" size="sm" className="h-8 text-[10px] font-black uppercase tracking-tighter" asChild>
                            <Link href={`/marketplace/services/${service.id}`}>Reservar</Link>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
