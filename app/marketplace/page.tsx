"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { ServiceCard } from "@/components/marketplace/service-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { SlidersHorizontal, Loader2, Sparkles, GraduationCap, Disc, Camera, Map, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

import { useSession } from "next-auth/react"

const CATEGORIES = [
    { id: "all", name: "Todos", icon: Sparkles },
    { id: "TEACHER", name: "Maestros", icon: GraduationCap },
    { id: "DJ", name: "DJs", icon: Disc },
    { id: "PHOTOGRAPHER", name: "Fotografía", icon: Camera },
    { id: "GUIDE", name: "Guías", icon: Map },
]

export default function MarketplacePage() {
    const { data: session } = useSession()
    const [services, setServices] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [activeCategory, setActiveCategory] = useState("all")
    const [userProfile, setUserProfile] = useState<any>(null)

    useEffect(() => {
        fetchServices()
        if (session?.user?.id) fetchUserProfile()
    }, [activeCategory, session?.user?.id])

    const fetchUserProfile = async () => {
        try {
            const res = await fetch(`/api/profiles/${session?.user?.id}`)
            if (res.ok) setUserProfile(await res.json())
        } catch (error) {
            console.error("Error fetching user profile:", error)
        }
    }

    const fetchServices = async () => {
        setLoading(true)
        try {
            const url = activeCategory === "all"
                ? "/api/marketplace/services"
                : `/api/marketplace/services?category=${activeCategory}`
            const res = await fetch(url)
            if (res.ok) {
                const data = await res.json()
                setServices(data)
            }
        } catch (error) {
            console.error("Error fetching services:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-6xl mx-auto space-y-12">

                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="text-center md:text-left space-y-4">
                            <Badge variant="gold" className="text-[10px] uppercase font-bold px-3 py-1">Marketplace</Badge>
                            <h1 className="text-4xl md:text-5xl font-serif text-white tracking-tight">
                                Servicios Profesionales de <span className="text-gold italic">Tango</span>
                            </h1>
                            <p className="text-gray-500 max-w-2xl text-sm">
                                Encuentra a los mejores maestros, DJs y profesionales para elevar tu experiencia milonguera.
                            </p>
                        </div>
                        <Button variant="gold" className="font-bold h-12 px-8 rounded-xl shadow-lg shadow-gold/10" asChild>
                            <Link href="/marketplace/new">Publicar Servicio</Link>
                        </Button>
                    </div>

                    {/* Category Filter Bar */}
                    <div className="flex flex-wrap justify-center gap-2">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={cn(
                                    "flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all border",
                                    activeCategory === cat.id
                                        ? "bg-gold text-charcoal border-gold shadow-[0_0_20px_rgba(197,160,89,0.3)]"
                                        : "bg-secondary/10 text-gray-400 border-white/5 hover:border-white/10 hover:bg-secondary/20"
                                )}
                            >
                                <cat.icon className="w-3.5 h-3.5" />
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Content Grid */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-24 gap-4">
                            <Loader2 className="w-8 h-8 text-gold animate-spin" />
                            <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest">Cargando catálogo...</p>
                        </div>
                    ) : services.length === 0 ? (
                        <div className="bg-secondary/5 border border-dashed border-white/5 rounded-3xl p-24 text-center">
                            <p className="text-gray-500 mb-6">No se encontraron servicios en esta categoría.</p>
                            <Button variant="outline" className="border-white/10" onClick={() => setActiveCategory("all")}>
                                Ver todos los servicios
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service) => (
                                <ServiceCard key={service.id} service={service} />
                            ))}
                        </div>
                    )}

                    {/* Become a Pro CTA */}
                    <div className="bg-gradient-to-r from-burgundy/20 to-transparent border border-burgundy/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-2 text-center md:text-left">
                            <h2 className="text-2xl font-serif text-white">¿Eres un profesional del Tango?</h2>
                            <p className="text-gray-500 text-sm max-w-md">Ofrece tus clases, servicios fotográficos o música a la comunidad mundial.</p>
                        </div>
                        {userProfile?.verificationStatus === "VERIFIED" ? (
                            <Button variant="outline" className="font-bold px-8 border-gold text-gold hover:bg-gold hover:text-charcoal" asChild>
                                <Link href="/professional/dashboard">Ir a mi Panel</Link>
                            </Button>
                        ) : userProfile?.verificationStatus === "PENDING" ? (
                            <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
                                <Clock className="w-5 h-5 text-amber-500 animate-pulse" />
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Revisión en curso</span>
                            </div>
                        ) : (
                            <Button variant="gold" className="font-bold px-8" asChild>
                                <Link href="/professional/onboarding">Empieza a Vender</Link>
                            </Button>
                        )}
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    )
}

function Badge({ children, variant, className }: any) {
    return (
        <span className={cn(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            variant === "gold" ? "border-gold/30 bg-gold/10 text-gold" : "border-transparent bg-primary text-primary-foreground",
            className
        )}>
            {children}
        </span>
    )
}
