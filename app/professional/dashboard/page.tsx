"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Calendar,
    CheckCircle2,
    XCircle,
    Clock,
    User,
    Loader2,
    Plus,
    ExternalLink,
    AlertCircle
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function ProfessionalDashboard() {
    const [bookings, setBookings] = useState<any[]>([])
    const [services, setServices] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        setLoading(true)
        try {
            const [bookingsRes, servicesRes] = await Promise.all([
                fetch("/api/marketplace/bookings?role=provider"),
                fetch("/api/marketplace/services") // This will need a filter for "my services" in the future
            ])

            if (bookingsRes.ok) setBookings(await bookingsRes.json())
            if (servicesRes.ok) setServices(await servicesRes.json())
        } catch (error) {
            console.error("Error fetching professional data:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleStatusUpdate = async (bookingId: string, status: "CONFIRMED" | "REJECTED") => {
        try {
            const res = await fetch(`/api/marketplace/bookings/${bookingId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            })

            if (res.ok) {
                setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b))
            }
        } catch (error) {
            console.error("Error updating booking status:", error)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-charcoal flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-gold animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-5xl mx-auto space-y-8">

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-serif text-white">Panel Profesional</h1>
                            <p className="text-gray-500 text-sm">Gestiona tus servicios y reservas de la comunidad.</p>
                        </div>
                        <Button variant="gold" className="font-bold gap-2" asChild>
                            <Link href="/professional/services/new">
                                <Plus className="w-4 h-4" />
                                Nuevo Servicio
                            </Link>
                        </Button>
                    </div>

                    <Tabs defaultValue="bookings" className="w-full">
                        <TabsList className="bg-secondary/20 border border-white/5 p-1 mb-8">
                            <TabsTrigger value="bookings" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal px-8 py-2 font-bold text-xs uppercase tracking-widest">
                                Solicitudes
                            </TabsTrigger>
                            <TabsTrigger value="agenda" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-charcoal px-8 py-2 font-bold text-xs uppercase tracking-widest">
                                Agenda
                            </TabsTrigger>
                            <TabsTrigger value="services" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal px-8 py-2 font-bold text-xs uppercase tracking-widest">
                                Mis Servicios
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="bookings" className="space-y-4">
                            {bookings.filter(b => b.status === "PENDING").length === 0 ? (
                                <div className="bg-secondary/5 border border-dashed border-white/5 rounded-2xl p-24 text-center">
                                    <Clock className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                                    <p className="text-gray-500 text-sm">No tienes nuevas solicitudes de reserva.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-4">
                                    {bookings.filter(b => b.status === "PENDING").map((booking) => (
                                        <div key={booking.id} className="bg-secondary/10 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:border-white/10">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 rounded-full overflow-hidden bg-charcoal flex-shrink-0">
                                                    {booking.user.image ? <img src={booking.user.image} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-secondary flex items-center justify-center"><User className="w-6 h-6 text-gray-700" /></div>}
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-white font-bold">{booking.user.name}</span>
                                                    </div>
                                                    <h3 className="text-gold text-sm font-serif">{booking.service.title}</h3>
                                                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                                                        {booking.scheduledAt ? new Date(booking.scheduledAt).toLocaleString() : "Pendiente de agendar"}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="ghost"
                                                    className="text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 text-[10px] font-bold uppercase tracking-widest px-4"
                                                    onClick={() => handleStatusUpdate(booking.id, "REJECTED")}
                                                >
                                                    Rechazar
                                                </Button>
                                                <Button
                                                    variant="gold"
                                                    className="text-[10px] font-black uppercase tracking-widest px-6"
                                                    onClick={() => handleStatusUpdate(booking.id, "CONFIRMED")}
                                                >
                                                    Confirmar
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </TabsContent>

                        <TabsContent value="agenda" className="space-y-4">
                            {bookings.filter(b => b.status === "CONFIRMED").length === 0 ? (
                                <div className="bg-emerald-500/5 border border-dashed border-emerald-500/10 rounded-2xl p-24 text-center">
                                    <Calendar className="w-12 h-12 text-emerald-500/20 mx-auto mb-4" />
                                    <p className="text-emerald-500/60 text-sm italic">Tu agenda está despejada por ahora.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-4">
                                    {bookings.filter(b => b.status === "CONFIRMED").map((booking) => (
                                        <div key={booking.id} className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-6 flex items-center justify-between group hover:bg-emerald-500/10 transition-all">
                                            <div className="flex items-center gap-6">
                                                <div className="flex flex-col items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-2xl border border-emerald-500/20 text-emerald-500">
                                                    <span className="text-[10px] font-black uppercase tracking-tight">{new Date(booking.scheduledAt).toLocaleString('es', { month: 'short' })}</span>
                                                    <span className="text-xl font-serif leading-none">{new Date(booking.scheduledAt).getDate()}</span>
                                                </div>
                                                <div className="space-y-1">
                                                    <h3 className="text-white font-bold group-hover:text-emerald-400 transition-colors">{booking.service.title}</h3>
                                                    <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                                                        <User className="w-3 h-3" /> {booking.user.name} • <Clock className="w-3 h-3" /> {new Date(booking.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="ghost" className="text-emerald-500 hover:bg-emerald-500/10" asChild>
                                                <Link href={`/marketplace/bookings/${booking.id}`}>Detalles</Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </TabsContent>

                        <TabsContent value="services" className="space-y-4">
                            <div className="bg-secondary/10 border border-white/5 rounded-2xl p-8 text-center">
                                <AlertCircle className="w-8 h-8 text-gold/50 mx-auto mb-4" />
                                <p className="text-gray-400 text-sm">Aquí verás tus servicios publicados para editarlos o pausarlos.</p>
                                <p className="text-[10px] text-gray-600 mt-2 uppercase font-bold tracking-widest">En desarrollo</p>
                            </div>
                        </TabsContent>
                    </Tabs>

                </div>
            </main>

            <Footer />
        </div>
    )
}
