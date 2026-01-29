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
    ArrowRight,
    Star
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { optimizeUrl } from "@/lib/cloudinary"
import { useToast } from "@/components/ui/toast-provider"
import { PaymentModal } from "@/components/marketplace/payment-modal"

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const { showToast } = useToast()
    const [service, setService] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [bookingLoading, setBookingLoading] = useState(false)
    const [bookingSuccess, setBookingSuccess] = useState(false)
    const [selectedDate, setSelectedDate] = useState<string>("")
    const [clientSecret, setClientSecret] = useState<string>("")
    const [isPaymentOpen, setIsPaymentOpen] = useState(false)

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
        if (!selectedDate) {
            showToast("error", "Por favor selecciona una fecha probable")
            return
        }

        setBookingLoading(true)
        try {
            // 1. Create Booking (PENDING)
            const res = await fetch("/api/marketplace/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: params.id,
                    scheduledAt: new Date(selectedDate).toISOString()
                })
            })

            if (!res.ok) throw new Error("Error creating booking")
            const booking = await res.json()

            // 2. If Service has Price, initiate Payment
            if (service.price && service.price > 0) {
                const paymentRes = await fetch("/api/stripe/payment-intent", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ bookingId: booking.id })
                })

                if (!paymentRes.ok) {
                    const err = await paymentRes.text()
                    if (paymentRes.status === 400 && err.includes("payments")) {
                        showToast("warning", "El profesional aún no ha configurado sus pagos. Se envió la solicitud pero no se cobró.")
                        setBookingSuccess(true)
                        return
                    }
                    throw new Error("Error initiating payment")
                }

                const { clientSecret } = await paymentRes.json()
                setClientSecret(clientSecret)
                setIsPaymentOpen(true)
            } else {
                // Free service or request for quote
                setBookingSuccess(true)
            }

        } catch (error) {
            console.error("Booking error:", error)
            showToast("error", "No se pudo procesar la reserva")
        } finally {
            setBookingLoading(false)
        }
    }

    const handlePaymentSuccess = () => {
        setIsPaymentOpen(false)
        setBookingSuccess(true)
        showToast("success", "¡Pago exitoso y reserva confirmada!")
    }

    const getReviews = () => {
        if (!service?.reviews) return { count: 0, average: 0, items: [] }
        const items = service.reviews
        const count = items.length
        const total = items.reduce((acc: number, r: any) => acc + r.rating, 0)
        return { count, average: count ? (total / count).toFixed(1) : 0, items }
    }

    const { count: reviewCount, average: averageRating, items: reviews } = getReviews()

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
                    <Link href="/marketplace" className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors mb-8 group">
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Volver al catálogo
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="space-y-6">
                                <div className="flex flex-wrap items-center gap-3">
                                    <Badge variant="gold" className="uppercase text-[10px] tracking-widest px-3 py-1">{service.category}</Badge>
                                    {provider.subscriptionTier === "PRO" && <Badge className="bg-gold text-charcoal border-none uppercase text-[10px] font-black px-3 py-1 tracking-tighter">PRO</Badge>}
                                    {reviewCount > 0 && (
                                        <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-full border border-white/10">
                                            <Star className="w-3 h-3 fill-gold text-gold" />
                                            <span className="text-xs font-bold text-white">{averageRating}</span>
                                            <span className="text-[10px] text-gray-400">({reviewCount})</span>
                                        </div>
                                    )}
                                </div>
                                <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">{service.title}</h1>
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
                            <div className="prose prose-invert max-w-none">
                                <h3 className="text-lg font-serif text-gold mb-4">Acerca de este servicio</h3>
                                <p className="text-gray-400 whitespace-pre-wrap leading-relaxed">
                                    {service.description || "No hay descripción detallada disponible para este servicio."}
                                </p>
                            </div>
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

                            {/* REVIEWS SECTION */}
                            <div className="pt-8 border-t border-white/5">
                                <h3 className="text-lg font-serif text-white mb-6 flex items-center gap-2">
                                    Reseñas <span className="text-gray-500 text-sm font-sans">({reviewCount})</span>
                                </h3>

                                {reviewCount === 0 ? (
                                    <div className="bg-white/5 rounded-xl p-6 text-center border border-white/5">
                                        <p className="text-gray-500 text-sm">Este servicio aún no tiene reseñas.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {reviews.map((review: any) => (
                                            <div key={review.id} className="bg-secondary/5 rounded-xl p-4 border border-white/5">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-charcoal overflow-hidden">
                                                            {review.author.image ? (
                                                                <img src={review.author.image} className="w-full h-full object-cover" />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center bg-gray-700 text-xs">?</div>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-white">{review.author.name}</p>
                                                            <p className="text-[10px] text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-0.5">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`w-3 h-3 ${i < review.rating ? "fill-gold text-gold" : "text-gray-700"}`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-gray-300 text-sm leading-relaxed">{review.comment}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-secondary/20 rounded-3xl border border-white/10 p-8 space-y-8 sticky top-24 shadow-2xl">
                                {bookingSuccess ? (
                                    <div className="text-center space-y-6 py-4">
                                        <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto">
                                            <CheckCircle2 className="w-8 h-8 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-serif text-white mb-2">¡Solicitud Enviada!</h3>
                                            <p className="text-gray-500 text-xs">Tu reserva ha sido registrada.</p>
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
                                                <label className="text-[10px] uppercase font-bold text-white tracking-widest px-1">Fecha Sugerida</label>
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
                                                {bookingLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                                                    <>
                                                        {service.price && service.price > 0 ? "Pagar y Reservar" : "Solicitar Reserva"}
                                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                    </>
                                                )}
                                            </Button>
                                            <p className="text-[9px] text-gray-600 text-center px-4 leading-relaxed uppercase font-bold tracking-tight">
                                                {service.price && service.price > 0
                                                    ? "El pago se procesará de forma segura a través de Stripe."
                                                    : "Al reservar, envías una solicitud al profesional."}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />

            <PaymentModal
                isOpen={isPaymentOpen}
                clientSecret={clientSecret}
                onClose={() => setIsPaymentOpen(false)}
                onSuccess={handlePaymentSuccess}
                amount={service?.price}
                currency={service?.currency || "USD"}
            />
        </div>
    )
}
