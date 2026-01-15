"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Plus, Calendar, Users, BarChart3,
    MoreHorizontal, ArrowUpRight, Loader2,
    Eye, Star, MapPin
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { NotificationManager } from "@/components/notifications/notification-manager"

export default function OrganizerDashboard() {
    const { data: session } = useSession()
    const [events, setEvents] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await fetch("/api/organizer/events")
                if (res.ok) {
                    const data = await res.json()
                    setEvents(data)
                }
            } catch (error) {
                console.error("Error fetching organizer events:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchEvents()
    }, [])

    const totalAttendees = events.reduce((acc, ev) => acc + (ev._count?.registrations || 0), 0)
    const totalViews = events.reduce((acc, ev) => acc + (ev.viewCount || 0), 0)
    const activeEvents = events.filter(ev => ev.status === "PUBLISHED").length

    if (loading) {
        return (
            <div className="min-h-screen bg-charcoal flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-gold animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-6xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-serif text-white tracking-tight">Panel de Organizador</h1>
                            <p className="text-gray-500 text-sm mt-1">Gestiona tus milongas y eventos internacionales.</p>
                        </div>
                        <Button variant="gold" className="font-bold gap-2" asChild>
                            <Link href="/events/new">
                                <Plus className="w-4 h-4" /> Nuevo Evento
                            </Link>
                        </Button>
                    </div>

                    {/* Notifications Control */}
                    <NotificationManager />

                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="bg-secondary/10 border-white/5">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <p className="text-xs text-gray-500 uppercase tracking-widest">Total Asistentes</p>
                                    <Users className="w-4 h-4 text-burgundy" />
                                </div>
                                <h3 className="text-3xl font-serif text-white">{totalAttendees}</h3>
                                <p className="text-[10px] text-gray-600 mt-1">Confirmados en la plataforma</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-secondary/10 border-white/5">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <p className="text-xs text-gray-500 uppercase tracking-widest">Visualizaciones</p>
                                    <Eye className="w-4 h-4 text-gold" />
                                </div>
                                <h3 className="text-3xl font-serif text-white">{totalViews}</h3>
                                <p className="text-[10px] text-gray-600 mt-1">Alcance total de tus eventos</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-secondary/10 border-white/5">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <p className="text-xs text-gray-500 uppercase tracking-widest">Eventos Activos</p>
                                    <Calendar className="w-4 h-4 text-green-500" />
                                </div>
                                <h3 className="text-3xl font-serif text-white">{activeEvents}</h3>
                                <p className="text-[10px] text-gray-600 mt-1">Milongas y festivales publicados</p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Events List */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-1">
                            <h2 className="text-sm uppercase tracking-[0.2em] text-gray-500 font-bold">Tus Eventos</h2>
                            <Button variant="link" className="text-gold text-xs">Ver historial completo</Button>
                        </div>

                        {events.length === 0 ? (
                            <div className="bg-secondary/5 border border-dashed border-white/5 rounded-2xl p-12 text-center">
                                <p className="text-gray-500 mb-4">Aún no has creado ningún evento.</p>
                                <Button variant="outline" className="border-white/10" asChild>
                                    <Link href="/events/new">Empezar ahora</Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {events.map((event) => (
                                    <div
                                        key={event.id}
                                        className="group bg-secondary/10 border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center gap-6 hover:border-white/15 transition-all"
                                    >
                                        {/* Event Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="text-lg font-serif text-white truncate">{event.title}</h3>
                                                <Badge
                                                    variant="outline"
                                                    className={cn(
                                                        "text-[9px] uppercase font-bold",
                                                        event.status === "PUBLISHED" ? "text-green-500 border-green-500/20" : "text-yellow-500 border-yellow-500/20"
                                                    )}
                                                >
                                                    {event.status === "PUBLISHED" ? "Publicado" : "Pendiente"}
                                                </Badge>
                                                {event.isPromoted && (
                                                    <Badge className="bg-gold text-charcoal text-[9px] uppercase font-bold border-none">Promocionado</Badge>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    {format(new Date(event.startsAt), "PPP", { locale: es })}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    {event.venue?.name || "Sin ubicación"}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Quick Stats */}
                                        <div className="flex items-center gap-8 px-4 border-l border-r border-white/5">
                                            <div className="text-center">
                                                <p className="text-[10px] text-gray-600 uppercase tracking-tighter">Asistentes</p>
                                                <p className="text-xl font-serif text-white">{event._count?.registrations || 0}</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-[10px] text-gray-600 uppercase tracking-tighter">Vistas</p>
                                                <p className="text-xl font-serif text-white">{event.viewCount || 0}</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-[10px] text-gray-600 uppercase tracking-tighter">Favs</p>
                                                <p className="text-xl font-serif text-white">{event._count?.favorites || 0}</p>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2">
                                            <Button variant="ghost" size="sm" className="h-9 px-4 text-xs text-gray-400 hover:text-white" asChild>
                                                <Link href={`/events/${event.id}/edit`}>Editar</Link>
                                            </Button>
                                            <Button variant="outline" size="sm" className="h-9 px-4 text-xs border-white/10 text-gold hover:bg-gold/5" asChild>
                                                <Link href={`/events/${event.id}`}>Ver</Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
