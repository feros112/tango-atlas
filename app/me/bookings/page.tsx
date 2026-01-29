"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Calendar,
    Clock,
    User,
    Briefcase,
    ChevronRight,
    Loader2,
    MessageSquare,
    AlertCircle,
    Star
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/toast-provider"
import { ReviewModal } from "@/components/marketplace/review-modal"

export default function MyBookingsPage() {
    const { showToast } = useToast()
    const [bookings, setBookings] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [reviewModalOpen, setReviewModalOpen] = useState(false)
    const [selectedBooking, setSelectedBooking] = useState<{ id: string, title: string } | null>(null)

    useEffect(() => {
        fetchBookings()
    }, [])

    const fetchBookings = async () => {
        setLoading(true)
        try {
            const res = await fetch("/api/marketplace/bookings?role=CUSTOMER")
            if (res.ok) {
                setBookings(await res.json())
            }
        } catch (error) {
            console.error("Error fetching bookings:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleReviewClick = (booking: any) => {
        setSelectedBooking({ id: booking.id, title: booking.service.title })
        setReviewModalOpen(true)
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "CONFIRMED": return "bg-green-500/10 text-green-500 border-green-500/20"
            case "REJECTED": return "bg-destructive/10 text-destructive border-destructive/20"
            case "PENDING": return "bg-amber-500/10 text-amber-500 border-amber-500/20"
            default: return "bg-gray-500/10 text-gray-500 border-gray-500/20"
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case "CONFIRMED": return "Confirmada"
            case "REJECTED": return "Rechazada"
            case "PENDING": return "Pendiente de revisión"
            default: return status
        }
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto space-y-8">

                    <div className="space-y-2">
                        <h1 className="text-3xl font-serif text-white">Mis Reservas</h1>
                        <p className="text-gray-500 text-sm">Gestiona tus solicitudes de clases y servicios profesionales.</p>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-8 h-8 text-gold animate-spin" />
                            <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest">Cargando tus reservas...</p>
                        </div>
                    ) : bookings.length === 0 ? (
                        <Card className="bg-secondary/5 border-dashed border-white/5 p-16 text-center">
                            <AlertCircle className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                            <p className="text-gray-500 mb-6">Aún no has solicitado ningún servicio.</p>
                            <Button variant="gold" asChild>
                                <Link href="/marketplace">Explorar Marketplace</Link>
                            </Button>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {bookings.map((booking) => (
                                <Card key={booking.id} className="bg-secondary/10 border-white/5 overflow-hidden group hover:border-white/10 transition-all">
                                    <CardContent className="p-0">
                                        <div className="flex flex-col md:flex-row md:items-center">
                                            {/* Status Indicator Bar (Mobile) */}
                                            <div className={cn("h-1 md:h-full md:w-1", getStatusColor(booking.status))} />

                                            <div className="p-6 flex-1 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-gold/5 flex items-center justify-center border border-gold/10 group-hover:bg-gold/10 transition-colors overflow-hidden">
                                                        {booking.service.user.image ? (
                                                            <img src={booking.service.user.image} alt={booking.service.user.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <Briefcase className="w-6 h-6 text-gold" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-white font-bold group-hover:text-gold transition-colors">{booking.service.title}</h3>
                                                        <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-500 uppercase tracking-widest font-black">
                                                            <User className="w-3 h-3" />
                                                            {booking.service.user.name}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col md:items-end gap-3">
                                                    <div className="flex items-center gap-2">
                                                        <Badge className={cn("px-3 py-1 border font-bold text-[10px] uppercase tracking-tighter", getStatusColor(booking.status))}>
                                                            {getStatusText(booking.status)}
                                                        </Badge>
                                                        {booking.review ? (
                                                            <Badge variant="outline" className="border-gold/30 text-gold bg-gold/5 text-[10px] uppercase tracking-tighter gap-1">
                                                                <Star className="w-3 h-3 fill-gold" /> {booking.review.rating}
                                                            </Badge>
                                                        ) : booking.status === "CONFIRMED" && (
                                                            <Button
                                                                variant="ghost"
                                                                className="h-7 text-[10px] uppercase text-gold hover:text-white"
                                                                onClick={() => handleReviewClick(booking)}
                                                            >
                                                                Calificar
                                                            </Button>
                                                        )}
                                                    </div>

                                                    <div className="text-right hidden sm:block">
                                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Solicitado el</p>
                                                        <p className="text-xs text-white">{new Date(booking.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                    <div className="bg-burgundy/5 border border-burgundy/10 p-6 rounded-2xl flex gap-4">
                        <AlertCircle className="w-6 h-6 text-burgundy flex-shrink-0" />
                        <div className="space-y-1">
                            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Nota sobre Pagos</h4>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                Los pagos realizados a través de la plataforma están asegurados. El profesional recibirá sus fondos una vez completado el servicio.
                            </p>
                        </div>
                    </div>

                </div>
            </main>

            <Footer />

            {selectedBooking && (
                <ReviewModal
                    isOpen={reviewModalOpen}
                    onClose={() => setReviewModalOpen(false)}
                    bookingId={selectedBooking.id}
                    serviceTitle={selectedBooking.title}
                    onSuccess={fetchBookings}
                />
            )}
        </div>
    )
}

function Button({ children, variant, className, asChild }: any) {
    const Component = asChild ? "span" : "button"
    return (
        <Component className={cn(
            "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-black uppercase tracking-widest transition-all",
            variant === "gold" ? "bg-gold text-charcoal hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]" : "bg-white/5 text-white",
            className
        )}>
            {children}
        </Component>
    )
}
