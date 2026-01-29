"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { TripCard } from "@/components/trips/trip-card"
import { CreateTripDialog } from "@/components/trips/create-trip-dialog"
import { Plane, Plus, Loader2 } from "lucide-react"

interface Trip {
    id: string;
    startDate: string;
    endDate: string;
    city: { name: string };
    country: { name: string };
}

export default function TripsPage() {
    const [trips, setTrips] = useState<Trip[]>([])
    const [loading, setLoading] = useState(true)
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    const fetchTrips = async () => {
        try {
            const res = await fetch("/api/trips")
            const data = await res.json()
            setTrips(data)
        } catch (err) {
            console.error("Error fetching trips:", err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchTrips()
    }, [])

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto max-w-4xl px-4 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-serif text-white tracking-tight">Mis Viajes</h1>
                        <p className="text-gray-500 text-sm mt-1">Anuncia tus viajes para encontrar partners en tu destino.</p>
                    </div>

                    <Button
                        variant="gold"
                        className="gap-2 shadow-[0_0_20px_rgba(197,160,89,0.2)]"
                        onClick={() => setIsCreateOpen(true)}
                    >
                        <Plus className="w-4 h-4" /> Anunciar Nuevo Viaje
                    </Button>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 text-gold animate-spin" />
                    </div>
                ) : trips.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-white/5 rounded-3xl bg-secondary/5 group">
                        <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mb-6 ring-4 ring-white/5 group-hover:scale-110 transition-transform duration-500">
                            <Plane className="w-10 h-10 text-gray-700" />
                        </div>
                        <h3 className="text-xl font-serif text-white mb-2">Aún no tienes viajes planeados</h3>
                        <p className="text-gray-500 max-w-sm mx-auto mb-8">
                            Tango Buddy te ayuda a conectar con la comunidad local antes de que bajes del avión.
                        </p>
                        <Button variant="goldOutline" onClick={() => setIsCreateOpen(true)}>
                            Empezar a planear
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {trips.map((trip) => (
                            <TripCard key={trip.id} trip={trip} onSuccess={fetchTrips} />
                        ))}
                    </div>
                )}

                <CreateTripDialog
                    isOpen={isCreateOpen}
                    onClose={() => setIsCreateOpen(false)}
                    onSuccess={() => {
                        setIsCreateOpen(false)
                        fetchTrips()
                    }}
                />

            </main>

            <Footer />
        </div>
    )
}
