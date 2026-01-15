"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Star, Share2, ExternalLink, Sparkles, CalendarCheck } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface EventCardProps {
    event: any
    onFavoriteToggle?: (id: string) => void
}

export function EventCard({ event, onFavoriteToggle }: EventCardProps) {
    const [isFavorite, setIsFavorite] = useState(false)
    const [isRegistered, setIsRegistered] = useState(false)
    const [attendeeCount, setAttendeeCount] = useState(0)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const res = await fetch(`/api/events/${event.id}/register`)
                if (res.ok) {
                    const data = await res.json()
                    setIsRegistered(data.registered)
                    setAttendeeCount(data.count)
                }
            } catch (error) {
                console.error("Error fetching registration status:", error)
            }
        }
        fetchStatus()
    }, [event.id])

    const startTime = new Date(event.startsAt)

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite)
        if (onFavoriteToggle) onFavoriteToggle(event.id)
    }

    const toggleRegistration = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/events/${event.id}/register`, { method: "POST" })
            if (res.ok) {
                const data = await res.json()
                setIsRegistered(data.registered)
                setAttendeeCount(prev => data.registered ? prev + 1 : prev - 1)
            }
        } catch (error) {
            console.error("Error toggling registration:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={cn(
            "group flex items-stretch gap-4 p-4 rounded-2xl bg-secondary/10 border transition-all",
            event.isPromoted
                ? "border-gold/30 bg-gold/5 shadow-lg shadow-gold/5"
                : "border-white/5 hover:border-white/15 hover:bg-secondary/20"
        )}>

            {/* Time Column */}
            <div className="flex flex-col items-center justify-center min-w-[70px] border-r border-white/5 pr-4">
                <span className="text-lg font-serif text-white leading-none">
                    {format(startTime, "HH:mm")}
                </span>
                <Clock className="w-3 h-3 text-gold/40 mt-1" />
            </div>

            {/* Content Column */}
            <div className="flex-1 min-w-0 py-1">
                <div className="flex flex-col mb-1">
                    {event.isPromoted && (
                        <div className="flex items-center gap-1 text-[8px] font-bold text-gold uppercase tracking-[0.2em] mb-1">
                            <Sparkles className="w-2.5 h-2.5" /> Destacado
                        </div>
                    )}
                    <div className="flex items-center gap-2">
                        <h3 className="text-lg font-serif text-white truncate group-hover:text-gold transition-colors">
                            {event.title}
                        </h3>
                        <Badge variant="outline" className="text-[9px] uppercase tracking-wider py-0 px-2 bg-charcoal/40 text-gray-400 border-white/5">
                            {event.type}
                        </Badge>
                    </div>
                </div>

                <div className="flex flex-col gap-1 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5 min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-burgundy shrink-0" />
                        <span className="truncate">{event.venue?.name || "Ubicación por confirmar"}</span>
                    </div>
                    {event.description && (
                        <p className="text-xs text-gray-600 line-clamp-1 mt-1 font-light italic">
                            "{event.description}"
                        </p>
                    )}
                </div>
            </div>

            {/* Actions Column */}
            <div className="flex flex-col justify-between items-end gap-2 pl-2">
                <div className="flex flex-col items-end gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "h-8 w-8 rounded-full transition-colors",
                            isFavorite ? "text-gold bg-gold/10" : "text-gray-600 hover:text-gold hover:bg-gold/5"
                        )}
                        onClick={toggleFavorite}
                    >
                        <Star className={cn("w-4 h-4", isFavorite && "fill-gold")} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        disabled={loading}
                        className={cn(
                            "h-8 px-3 rounded-full transition-all text-[10px] font-bold uppercase tracking-tight",
                            isRegistered
                                ? "bg-burgundy text-white hover:bg-burgundy/90 border-none"
                                : "text-gray-400 border border-white/5 hover:border-burgundy/30 hover:text-burgundy"
                        )}
                        onClick={toggleRegistration}
                    >
                        {loading ? (
                            <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                        ) : (
                            <div className="flex items-center gap-1.5">
                                <CalendarCheck className="w-3.5 h-3.5" />
                                {isRegistered ? "Asistiré" : "Asistir"}
                            </div>
                        )}
                    </Button>
                </div>

                <div className="flex items-center gap-3">
                    {attendeeCount > 0 && (
                        <span className="text-[10px] text-gray-600 font-medium">
                            {attendeeCount} asistirán
                        </span>
                    )}
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-700 hover:text-white">
                            <Share2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-700 hover:text-white">
                            <ExternalLink className="w-3.5 h-3.5" />
                        </Button>
                    </div>
                </div>
            </div>

        </div>
    )
}
