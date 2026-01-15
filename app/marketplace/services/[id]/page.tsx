"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Calendar as CalendarIcon,
    MapPin,
    Clock,
    ShieldCheck,
    ChevronLeft,
    GraduationCap,
    Loader2,
    CheckCircle2,
    ArrowRight
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { optimizeUrl } from "@/lib/cloudinary"
import { cn } from "@/lib/utils"

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const [service, setService] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [bookingLoading, setBookingLoading] = useState(false)
    const [bookingSuccess, setBookingSuccess] = useState(false)
    const [selectedDate, setSelectedDate] = useState<string>("")

    useEffect(() => {
        fetchService()
    }, [params.id])

    const fetchService = async () => {
        try {
            const res = await fetch(`/api/marketplace/services/${params.id}`)
            if (res.ok) {
                const data = await res.json()
                setService(data)
            }
        } catch (error) {
            console.error("Error fetching service:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleBooking = async () => {
        setBookingLoading(true)
        try {
            const res = await fetch("/api/marketplace/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: params.id,
                    scheduledAt: selectedDate ? new Date(selectedDate).toISOString() : undefined
                })
            })

            if (res.ok) {
                setBookingSuccess(true)
            }
        } catch (error) {
            console.error("Booking error:", error)
        } finally {
            setBookingLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-charcoal flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-gold animate-spin" />
            </div>
        )
    }

    if (!service) {
        return (
            <div className="min-h-screen bg-charcoal flex flex-col items-center justify-center p-4">
                <h1 className="text-white text-2xl mb-4 text-serif">Servicio no encontrado</h1>
                <Button variant="outline" asChild>
                    <Link href="/marketplace">Volver al Marketplace</Link>
                </Button>
            </div>
        )
    }

    const provider = service.user;

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="max-w-6xl mx-auto">

                    {/* Breadcrumbs / Back */}
                    <Link href="/marketplace" className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors mb-8 group">
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Volver al catálogo
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Left Content (Info) */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Hero Section */}
                            <div className="space-y-6">
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="gold" className="uppercase text-[10px] tracking-widest px-3 py-1">{service.category}</Badge>
                                    {provider.subscriptionTier === "PRO" && <Badge className="bg-gold text-charcoal border-none uppercase text-[10px] font-black px-3 py-1 tracking-tighter">PRO</Badge>}
                                </div>

                                <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                                    {service.title}
                                </h1>

                                <div className="flex items-center gap-4 py-4 border-y border-white/5">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary">
                                        {provider.image && <img src={optimizeUrl(provider.image, { width: 100, height: 100 })} className="w-full h-full object-cover" />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-sm font-bold text-white">{provider.name}</span>
                                            {provider.tangoProfile?.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-gold" />}
                                        </div>
                                        <p className="text-xs text-gray-500">{provider.tangoProfile?.city?.name || "Global"}</p>
                                    </div>
                                    <Button variant="ghost" size="sm" className="ml-auto text-[10px] uppercase font-bold tracking-widest" asChild>
                                        <Link href={`/profiles/${provider.id}`}>Ver Perfil</Link>
                                    </Button>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="prose prose-invert max-w-none">
                                <h3 className="text-lg font-serif text-gold mb-4">Acerca de este servicio</h3>
                                <p className="text-gray-400 whitespace-pre-wrap leading-relaxed">
                                    {service.description || "No hay descripción detallada disponible para este servicio."}
                                </p>
                            </div>

                            {/* Additional Info Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-secondary/10 p-4 rounded-2xl border border-white/5 flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-gold mt-1" />
                                    <div>
                                        <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">Lugar</span>
                                        <span className="text-sm text-white">{service.location || "A convenir / Online"}</span>
                                    </div>
                                </div>
                                <div className="bg-secondary/10 p-4 rounded-2xl border border-white/5 flex items-start gap-3">
                                    <Clock className="w-5 h-5 text-gold mt-1" />
                                    <div>
                                        <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">Duración</span>
                                        <span className="text-sm text-white">Consulte con el profesional</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Right Sidebar (Booking) */}
                        <div className="lg:col-span-1">
                            <div className="bg-secondary/20 rounded-3xl border border-white/10 p-8 space-y-8 sticky top-24 shadow-2xl">

                                {bookingSuccess ? (
                                    <div className="text-center space-y-6 py-4">
                                        <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto">
                                            <CheckCircle2 className="w-8 h-8 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-serif text-white mb-2">¡Solicitud Enviada!</h3>
                                            <p className="text-gray-500 text-xs">El profesional revisará tu solicitud y te contactará pronto.</p>
                                        </div>
                                        <Button variant="gold" className="w-full font-bold" onClick={() => router.push("/marketplace")}>
                                            Volver al Marketplace
                                        </Button>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest block mb-1">Precio</span>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-serif text-white">
                                                    {service.price ? `${service.price} ${service.currency}` : "S/P"}
                                                </span>
                                                {!service.price && <span className="text-gray-500 text-xs">(Consultar precio)</span>}
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase font-bold text-white tracking-widest px-1">Fecha Sugerida (Opcional)</label>
                                                <input
                                                    type="datetime-local"
                                                    className="w-full bg-charcoal border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold outline-none transition-colors"
                                                    value={selectedDate}
                                                    onChange={(e) => setSelectedDate(e.target.value)}
                                                />
                                            </div>

                                            <Button
                                                variant="gold"
                                                className="w-full h-12 font-black uppercase tracking-widest group"
                                                onClick={handleBooking}
                                                disabled={bookingLoading}
                                            >
                                                {bookingLoading ? (
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                ) : (
                                                    <>
                                                        Reservar ahora
                                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                    </>
                                                )}
                                            </Button>

                                            <p className="text-[9px] text-gray-600 text-center px-4 leading-relaxed uppercase font-bold tracking-tight">
                                                Al reservar, envías una solicitud al profesional. El pago se coordina directamente con el prestador.
                                            </p>
                                        </div>

                                        <div className="pt-6 border-t border-white/5 space-y-4">
                                            <div className="flex items-center gap-3 text-xs text-gray-500">
                                                <GraduationCap className="w-4 h-4 text-gold/60" />
                                                Calidad garantizada
                                            </div>
                                            <div className="flex items-center gap-3 text-xs text-gray-500">
                                                <CalendarIcon className="w-4 h-4 text-gold/60" />
                                                Cancelación flexible
                                            </div>
                                        </div>
                                    </>
                                )}

                            </div>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
