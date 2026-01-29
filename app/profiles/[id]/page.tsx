"use client"

import { useState, useEffect, use } from "react"
import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Users, MapPin, Star, Calendar,
    Languages, Shield, Loader2,
    ChevronLeft, MessageSquare, UserPlus, Check,
    ShieldCheck, Gem, Edit, Sparkles, Heart, Target, Plane
} from "lucide-react"
import Link from "next/link"
import { VideoGallery } from "@/components/profiles/video-gallery"
import { ReferenceList } from "@/components/profiles/reference-list"
import { NotificationManager } from "@/components/notifications/notification-manager"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const { data: session } = useSession()
    const router = useRouter()
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [requesting, setRequesting] = useState(false)
    const [connectionStatus, setConnectionStatus] = useState<string | null>(null)
    const [isFavorited, setIsFavorited] = useState(false)

    const isOwnProfile = session?.user?.id === id

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch(`/api/profiles/${id}`)
                if (!res.ok) throw new Error("Perfil no encontrado")
                const data = await res.json()
                setProfile(data)

                // Check favorite status
                const favRes = await fetch(`/api/profiles/${id}/favorite`)
                if (favRes.ok) {
                    const favData = await favRes.json()
                    setIsFavorited(favData.favorited)
                }

                // Also check if there's an existing connection
                const connRes = await fetch(`/api/connections?status=PENDING,ACCEPTED`)
                const connections = await connRes.json()
                const existing = connections.find((c: any) =>
                    c.requesterId === id || c.receiverId === id
                )
                if (existing) setConnectionStatus(existing.status)

            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchProfile()
    }, [id])

    const handleConnect = async () => {
        setRequesting(true)
        try {
            const res = await fetch("/api/connections", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ targetUserId: id })
            })
            if (res.ok) {
                setConnectionStatus("PENDING")
            }
        } catch (err) {
            console.error(err)
        } finally {
            setRequesting(false)
        }
    }

    const handleFavorite = async () => {
        try {
            const res = await fetch(`/api/profiles/${id}/favorite`, { method: "POST" })
            if (res.ok) {
                const data = await res.json()
                setIsFavorited(data.favorited)
            }
        } catch (err) {
            console.error(err)
        }
    }

    if (loading) return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
        </div>
    )

    if (!profile) {
        if (isOwnProfile) {
            return (
                <div className="min-h-screen bg-charcoal flex flex-col items-center justify-center p-4">
                    <Navbar />
                    <div className="max-w-md w-full text-center space-y-6 pt-20">
                        <div className="w-20 h-20 bg-burgundy/10 rounded-full flex items-center justify-center mx-auto ring-1 ring-burgundy/20">
                            <Sparkles className="w-10 h-10 text-gold" />
                        </div>
                        <h2 className="text-3xl font-serif text-white">¡Bienvenido a Tango Buddy!</h2>
                        <p className="text-gray-400">Tu perfil personal aún no ha sido configurado. Completa tu información para empezar a conectar con la comunidad.</p>
                        <Button variant="gold" size="lg" className="w-full font-bold" asChild>
                            <Link href="/onboarding">Configurar mi perfil</Link>
                        </Button>
                    </div>
                    <Footer />
                </div>
            )
        }

        return (
            <div className="min-h-screen bg-charcoal flex flex-col items-center justify-center p-4">
                <Navbar />
                <div className="text-center space-y-4 pt-20">
                    <Shield className="w-16 h-16 text-gray-700 mx-auto opacity-20" />
                    <p className="text-gray-500">El perfil que buscas no existe o ha sido configurado como privado.</p>
                    <Button variant="outline" className="border-white/10 text-gray-400" asChild>
                        <Link href="/search">Volver a la búsqueda</Link>
                    </Button>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto max-w-2xl px-4 py-8 pt-20">

                {/* Back Button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center text-gray-500 hover:text-white transition-colors mb-6 text-sm"
                >
                    <ChevronLeft className="w-4 h-4 mr-1" /> Volver
                </button>

                {isOwnProfile && (
                    <div className="mb-8">
                        <NotificationManager />
                    </div>
                )}

                {/* Profile Header Card */}
                <div className="relative mb-8 text-center sm:text-left sm:flex sm:items-end sm:gap-6">
                    <div className="relative mx-auto sm:mx-0 w-32 h-32 rounded-full overflow-hidden border-4 border-burgundy shadow-2xl">
                        {profile.user.image ? (
                            <img src={profile.user.image} alt={profile.user.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-secondary flex items-center justify-center">
                                <Users className="w-12 h-12 text-gray-700" />
                            </div>
                        )}
                    </div>

                    <div className="mt-4 sm:mt-0 flex-1">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 justify-center sm:justify-start">
                                <h1 className="text-4xl font-serif text-white tracking-tight">{profile.user.name}</h1>
                                {profile.isVerified && (
                                    <ShieldCheck className="w-6 h-6 text-gold fill-gold/10" />
                                )}
                                {profile.user.subscriptionTier === "PRO" && (
                                    <Gem className="w-5 h-5 text-burgundy animate-pulse" />
                                )}
                                {!isOwnProfile && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className={cn("h-10 w-10 rounded-full", isFavorited ? "text-burgundy bg-burgundy/10" : "text-gray-600 hover:text-burgundy hover:bg-burgundy/5")}
                                        onClick={handleFavorite}
                                    >
                                        <Heart className={cn("w-6 h-6", isFavorited && "fill-burgundy")} />
                                    </Button>
                                )}
                            </div>
                            <p className="text-gray-500 text-sm">@{profile.user.name.toLowerCase().replace(' ', '_')}</p>
                        </div>

                        <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
                            <Badge variant="gold" className="px-3 py-1 font-bold tracking-wider">{profile.iAm}</Badge>
                            <Badge variant="outline" className="px-3 py-1 border-white/10 text-gold">{profile.level}</Badge>
                            {profile.verificationStatus === "VERIFIED" && (
                                <Badge className="bg-gold text-charcoal border-none px-3 py-1 font-black uppercase tracking-tighter shadow-[0_0_15px_rgba(197,160,89,0.4)]">
                                    Tango Professional
                                </Badge>
                            )}
                            {profile.user.subscriptionTier === "PRO" && (
                                <Badge className="bg-gradient-to-r from-burgundy to-gold border-none text-white px-3 py-1 font-bold">PRO Member</Badge>
                            )}
                        </div>
                        {profile.verificationStatus === "VERIFIED" && profile.professionalRoles && (
                            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-3">
                                {profile.professionalRoles.split(",").map((role: string) => (
                                    <span key={role} className="text-[10px] text-gray-500 uppercase font-black tracking-widest bg-white/5 px-2 py-0.5 rounded">
                                        {role}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {isOwnProfile && (
                        <div className="absolute top-0 right-0 sm:relative sm:top-auto sm:right-auto mt-4 sm:mt-0">
                            <Button variant="outline" size="sm" className="border-white/10 text-gray-400 hover:text-white" asChild>
                                <Link href="/onboarding">
                                    <Edit className="w-4 h-4 mr-2" /> Editar Perfil
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>

                {/* Main Content Grid */}
                <div className="grid gap-8 pb-20">

                    {/* Pro Call to Action (Own Profile) */}
                    {isOwnProfile && profile.user.subscriptionTier === "FREE" && (
                        <Card className="bg-gradient-to-br from-burgundy/20 to-gold/10 border-gold/20 overflow-hidden relative group">
                            <Sparkles className="absolute -right-4 -top-4 w-24 h-24 text-gold/5 group-hover:scale-110 transition-transform" />
                            <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="text-center sm:text-left">
                                    <h3 className="font-serif text-lg text-white">Lleva tu experiencia al siguiente nivel</h3>
                                    <p className="text-xs text-gray-400 mt-1">Mira quién te guardó, usa filtros exactos y destaca en la pista.</p>
                                </div>
                                <Button variant="gold" className="font-bold whitespace-nowrap">Conoce Tango Pro</Button>
                            </CardContent>
                        </Card>
                    )}

                    {/* Stats Card */}
                    <Card className="bg-secondary/20 border-white/5">
                        <CardContent className="p-6 grid grid-cols-3 gap-4 divide-x divide-white/5">
                            <div className="text-center">
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Match</p>
                                <div className="flex items-center justify-center gap-1.5">
                                    <Star className="w-4 h-4 text-gold fill-gold" />
                                    <span className="text-xl font-serif text-white">85%</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Experiencia</p>
                                <span className="text-sm font-medium text-gray-300">{profile.experienceYears || "N/A"}</span>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Idiomas</p>
                                <div className="flex items-center justify-center gap-1 text-gray-300">
                                    <Languages className="w-3 h-3 text-gold" />
                                    <span className="text-sm font-medium">{profile.languages || "ES/EN"}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* styles & Goals */}
                    <div className="grid sm:grid-cols-2 gap-8">
                        <section>
                            <h3 className="text-xs uppercase tracking-[0.2em] text-gray-600 mb-4 font-bold px-1 flex items-center gap-2">
                                <Sparkles className="w-3 h-3 text-gold" /> Estilos que disfruta
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.user.stylesList?.length > 0 ? (
                                    profile.user.stylesList.map((s: any) => (
                                        <Badge key={s.style} variant="secondary" className="bg-secondary/40 border-white/5 text-gray-300 px-3 py-1 font-medium">
                                            {s.style}
                                        </Badge>
                                    ))
                                ) : (
                                    profile.styles.split(',').filter(Boolean).map((style: string) => (
                                        <Badge key={style} variant="secondary" className="bg-secondary/40 border-white/5 text-gray-300 px-3 py-1">
                                            {style}
                                        </Badge>
                                    ))
                                )}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-[0.2em] text-gray-600 mb-4 font-bold px-1 flex items-center gap-2">
                                <Target className="w-3 h-3 text-burgundy" /> Objetivos de tango
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.user.goals?.length > 0 ? (
                                    profile.user.goals.map((g: any) => (
                                        <Badge key={g.goal} variant="outline" className="border-gold/20 text-gold px-3 py-1 bg-gold/5">
                                            {g.goal}
                                        </Badge>
                                    ))
                                ) : (
                                    <p className="text-xs text-gray-600 italic">No especificados</p>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* Mobility */}
                    <section className="bg-secondary/10 p-6 rounded-2xl border border-white/5">
                        <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-bold flex items-center gap-2">
                            <Plane className="w-4 h-4 text-gold" /> Disponibilidad de Viaje
                        </h3>
                        <div className="flex gap-6">
                            <div className={cn("flex items-center gap-2 text-sm", profile.user.mobility?.willingLocal ? "text-white" : "text-gray-600")}>
                                <div className={cn("w-2 h-2 rounded-full", profile.user.mobility?.willingLocal ? "bg-gold" : "bg-gray-800")} /> Local
                            </div>
                            <div className={cn("flex items-center gap-2 text-sm", profile.user.mobility?.willingNational ? "text-white" : "text-gray-600")}>
                                <div className={cn("w-2 h-2 rounded-full", profile.user.mobility?.willingNational ? "bg-gold" : "bg-gray-800")} /> Nacional
                            </div>
                            <div className={cn("flex items-center gap-2 text-sm", profile.user.mobility?.willingInternational ? "text-white" : "text-gray-600")}>
                                <div className={cn("w-2 h-2 rounded-full", profile.user.mobility?.willingInternational ? "bg-gold" : "bg-gray-800")} /> Internacional
                            </div>
                        </div>
                    </section>

                    {/* Trips */}
                    {profile.user.tripPlans?.length > 0 && (
                        <section>
                            <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-bold px-1 flex items-center gap-2">
                                <Calendar className="w-3 h-3" /> Viajes Confirmados
                            </h3>
                            <div className="grid gap-3">
                                {profile.user.tripPlans.map((trip: any) => (
                                    <div key={trip.id} className="flex items-center justify-between p-4 bg-secondary/20 border border-white/5 rounded-2xl hover:bg-secondary/30 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center border border-burgundy/20">
                                                <MapPin className="w-6 h-6 text-burgundy" />
                                            </div>
                                            <div>
                                                <p className="text-white font-serif text-lg">{trip.city?.name || "Destino"}</p>
                                                <p className="text-xs text-gray-500 font-medium">
                                                    {new Date(trip.startDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} – {new Date(trip.endDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                </p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className="text-[10px] border-white/10 text-gray-400 capitalize bg-white/5">Confirmado</Badge>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Bio */}
                    <section className="bg-secondary/5 p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
                            <Shield className="w-24 h-24 text-white" />
                        </div>
                        <h3 className="text-xs uppercase tracking-[0.3em] text-gray-600 mb-4 font-bold">Resumen de Baile</h3>
                        <p className="text-gray-300 leading-relaxed italic text-lg font-serif">
                            &ldquo;{profile.bio || "Este bailarín aún no ha compartido su bio, pero está listo para la pista."}&rdquo;
                        </p>
                    </section>

                    {/* Videos (Fase 2) */}
                    {profile.videoLinks && (
                        <VideoGallery videoLinks={profile.videoLinks} />
                    )}

                    {/* Referencias (Fase 2) */}
                    <ReferenceList targetUserId={id} targetUserName={profile.user.name} />
                </div>

            </main>

            {/* Sticky Action Bar */}
            <div className="sticky bottom-0 w-full bg-charcoal/80 backdrop-blur-xl border-t border-white/5 p-4 safe-area-bottom">
                <div className="container mx-auto max-w-2xl flex gap-3">
                    {connectionStatus === "ACCEPTED" ? (
                        <Button variant="gold" className="flex-1 h-12 gap-2" asChild>
                            <Link href="/connections">
                                <MessageSquare className="w-4 h-4" /> Enviar Mensaje
                            </Link>
                        </Button>
                    ) : connectionStatus === "PENDING" ? (
                        <Button variant="outline" className="flex-1 h-12 gap-2 border-white/10 text-gray-400 cursor-default">
                            <Check className="w-4 h-4" /> Solicitud Enviada
                        </Button>
                    ) : (
                        <Button
                            variant="goldOutline"
                            className="flex-1 h-12 gap-2 border-gold text-gold hover:bg-gold hover:text-black"
                            onClick={handleConnect}
                            disabled={requesting}
                        >
                            {requesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
                            Conectar para Bailar
                        </Button>
                    )}

                    <Button variant="ghost" className="h-12 w-12 text-gray-600 hover:text-white" title="Reportar">
                        <Shield className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <Footer />
        </div>
    )
}
