"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { EventsFilter } from "@/components/events/event-filters"
import { EventCard } from "@/components/events/event-card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Loader2, Music2, Search, Plus, Heart } from "lucide-react"
import { format, isToday, isTomorrow, startOfDay } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

export default function EventsPage() {
    const [events, setEvents] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [activeCategory, setActiveCategory] = useState("all")
    const [cityId, setCityId] = useState("") // Future: Get from user profile or selector

    const fetchEvents = async () => {
        setLoading(true)
        try {
            const url = new URL("/api/events", window.location.origin)
            if (cityId) url.searchParams.set("cityId", cityId)

            const res = await fetch(url.toString())
            const data = await res.json()
            setEvents(data)
        } catch (err) {
            console.error("Error fetching events:", err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEvents()
    }, [cityId])

    const filteredEvents = activeCategory === "all"
        ? events
        : events.filter(e => e.type === activeCategory)

    // Grouping logic
    const groupedEvents = filteredEvents.reduce((acc: any, event: any) => {
        const date = startOfDay(new Date(event.startsAt)).toISOString()
        if (!acc[date]) acc[date] = []
        acc[date].push(event)
        return acc
    }, {})

    const sortedDates = Object.keys(groupedEvents).sort()

    const getDateLabel = (dateStr: string) => {
        const date = new Date(dateStr)
        if (isToday(date)) return "HOY"
        if (isTomorrow(date)) return "MAÑANA"
        return format(date, "EEEE d 'DE' MMMM", { locale: es }).toUpperCase()
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto max-w-2xl px-4 py-8">

                {/* Header Section */}
                <div className="mb-10 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-serif text-white tracking-tight">Agenda Cultural</h1>
                            <p className="text-gray-500 text-sm mt-1 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-burgundy" />
                                Buenos Aires, Argentina
                            </p>
                        </div>
                        <Button variant="gold" className="gap-2 shadow-lg shadow-gold/10 hidden sm:flex">
                            <Plus className="w-4 h-4" /> Publicar Evento
                        </Button>
                    </div>

                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                        <EventsFilter
                            activeCategory={activeCategory}
                            onCategoryChange={setActiveCategory}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 text-gold animate-spin" />
                    </div>
                ) : filteredEvents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-white/5 rounded-3xl bg-secondary/5">
                        <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-6 ring-4 ring-white/5">
                            <Music2 className="w-8 h-8 text-gray-700" />
                        </div>
                        <h3 className="text-xl font-serif text-white mb-2">No hay eventos programados</h3>
                        <p className="text-gray-500 max-w-xs mx-auto text-sm">
                            Vuelve pronto o cambia los filtros para ver qué está pasando en la comunidad.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-10 animate-in fade-in duration-700">
                        {sortedDates.map(dateStr => (
                            <div key={dateStr} className="space-y-4">
                                <div className="sticky top-16 z-10 bg-charcoal/95 backdrop-blur-sm py-2">
                                    <div className="flex items-center gap-4">
                                        <h2 className="text-xs font-bold tracking-[0.3em] text-gold shrink-0">
                                            {getDateLabel(dateStr)}
                                        </h2>
                                        <div className="h-px w-full bg-white/5" />
                                    </div>
                                </div>

                                <div className="grid gap-3">
                                    {groupedEvents[dateStr].map((event: any) => (
                                        <EventCard key={event.id} event={event} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </main>

            <Footer />
        </div>
    )
}
