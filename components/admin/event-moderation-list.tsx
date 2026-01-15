"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    CheckCircle2,
    XCircle,
    Eye,
    Loader2,
    Calendar,
    MapPin,
    User
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

export function EventModerationList() {
    const [events, setEvents] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const fetchPendingEvents = async () => {
        setLoading(true)
        try {
            // In a real scenario, this would be /api/admin/events?status=PENDING
            const res = await fetch("/api/events") // Mocking with public API for now
            const data = await res.json()
            setEvents(data.filter((e: any) => e.status === "PENDING_REVIEW" || e.status === "PUBLISHED").slice(0, 5))
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPendingEvents()
    }, [])

    const handleAction = async (id: string, action: 'approve' | 'reject') => {
        // Mocking API call to /api/admin/events/[id]
        alert(`${action === 'approve' ? 'Aprobado' : 'Rechazado'} evento ${id}`)
        setEvents(prev => prev.filter(e => e.id !== id))
    }

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="w-6 h-6 animate-spin text-blue-400" /></div>

    if (events.length === 0) return (
        <div className="p-12 text-center text-gray-500 italic">
            No hay eventos pendientes de revisión.
        </div>
    )

    return (
        <div className="divide-y divide-white/5">
            {events.map((event) => (
                <div key={event.id} className="p-4 flex items-center justify-between group hover:bg-white/5 transition-colors">
                    <div className="space-y-1 min-w-0 flex-1 pr-4">
                        <div className="flex items-center gap-2">
                            <h4 className="text-white font-medium truncate">{event.title}</h4>
                            <Badge variant="outline" className="text-[9px] uppercase border-blue-500/30 text-blue-400 bg-blue-500/5">
                                {event.type}
                            </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500">
                            <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>{format(new Date(event.startsAt), "PPp", { locale: es })}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>{event.city?.name || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                <span>{event.organizer?.name || "Anónimo"}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <Button variant="ghost" size="sm" className="h-9 w-9 p-0 text-gray-400 hover:text-blue-400">
                            <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 w-9 p-0 text-gray-400 hover:text-green-500"
                            onClick={() => handleAction(event.id, 'approve')}
                        >
                            <CheckCircle2 className="w-4 h-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 w-9 p-0 text-gray-400 hover:text-destructive"
                            onClick={() => handleAction(event.id, 'reject')}
                        >
                            <XCircle className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    )
}
