"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Trash2, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface Trip {
    id: string;
    startDate: string;
    endDate: string;
    visibility: string;
    city: { name: string };
    country: { name: string };
}

export function TripCard({ trip, onSuccess }: { trip: Trip, onSuccess: () => void }) {
    const [deleting, setDeleting] = useState(false)

    const startDate = new Date(trip.startDate)
    const endDate = new Date(trip.endDate)
    const isToday = new Date() >= startDate && new Date() <= endDate
    const isPast = new Date() > endDate

    const handleDelete = async () => {
        if (!confirm("¿Seguro que quieres eliminar este viaje? Dejarás de ser visible como visitante en esta ciudad.")) return

        setDeleting(true)
        try {
            const res = await fetch(`/api/trips/${trip.id}`, { method: "DELETE" })
            if (res.ok) {
                onSuccess()
            }
        } catch (err) {
            console.error(err)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <Card className={cn(
            "bg-secondary/20 border-white/5 overflow-hidden transition-all hover:border-white/10",
            isPast && "opacity-60"
        )}>
            <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">

                    {/* Date Column */}
                    <div className="bg-secondary/40 p-6 flex flex-col items-center justify-center min-w-[120px] border-b sm:border-b-0 sm:border-r border-white/5">
                        <span className="text-3xl font-serif text-gold leading-none">
                            {format(startDate, "dd")}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-2">
                            {format(startDate, "MMM", { locale: es })}
                        </span>
                    </div>

                    {/* Main Info */}
                    <div className="flex-1 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-xl font-serif text-white">{trip.city.name}</h3>
                                {isToday ? (
                                    <Badge variant="gold" className="text-[9px] animate-pulse">ACTIVO</Badge>
                                ) : isPast ? (
                                    <Badge variant="outline" className="text-[9px] text-gray-600 border-gray-800">PASADO</Badge>
                                ) : (
                                    <Badge variant="outline" className="text-[9px] text-gray-400 border-white/10">PLANEADO</Badge>
                                )}
                            </div>

                            <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-3 h-3 text-burgundy" />
                                    <span>{trip.country.name}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-3 h-3 text-gold" />
                                    <span>
                                        {format(startDate, "PP", { locale: es })} - {format(endDate, "PP", { locale: es })}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                            <Badge variant="outline" className="text-[9px] border-white/10 text-gray-500 bg-white/5">
                                {trip.visibility === "PUBLIC" ? "Público" : "Solo Conexiones"}
                            </Badge>
                            <div className="flex gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-10 w-10 text-gray-600 hover:text-white hover:bg-white/5"
                                >
                                    <div className="w-4 h-4 rounded-full border border-gray-600" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-10 w-10 text-gray-600 hover:text-destructive hover:bg-destructive/10 transition-colors"
                                    onClick={handleDelete}
                                    disabled={deleting}
                                >
                                    {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>
            </CardContent>
        </Card>
    )
}
