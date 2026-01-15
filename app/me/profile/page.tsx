import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { MapPin, Edit, Calendar, Star, Users } from "lucide-react"
import Link from "next/link"

export default async function MyProfilePage() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/login")
    }

    // Fetch user's tango profile
    const profile = await prisma.tangoProfile.findUnique({
        where: { userId: session.user.id },
        include: {
            user: {
                select: {
                    name: true,
                    email: true,
                    image: true,
                }
            },
            city: {
                select: {
                    name: true,
                    country: {
                        select: { name: true }
                    }
                }
            }
        }
    })

    if (!profile) {
        redirect("/onboarding")
    }

    // Get connection count
    const connectionCount = await prisma.connection.count({
        where: {
            OR: [
                { requesterId: session.user.id },
                { receiverId: session.user.id }
            ],
            status: "ACCEPTED"
        }
    })

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 pt-24">
                {/* Header with Edit Button */}
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-serif text-white">Mi Perfil</h1>
                    <Button variant="goldOutline" asChild>
                        <Link href="/me/profile/edit">
                            <Edit className="w-4 h-4 mr-2" />
                            Editar Perfil
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Profile Card */}
                    <div className="lg:col-span-2 bg-secondary/30 border border-white/10 rounded-2xl p-8">
                        {/* Profile Header */}
                        <div className="flex items-start gap-6 mb-8">
                            {/* Avatar */}
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold/20 to-burgundy/20 flex items-center justify-center text-3xl font-serif text-gold border-2 border-gold/30">
                                {profile.user.name?.[0]?.toUpperCase() || "?"}
                            </div>

                            {/* Basic Info */}
                            <div className="flex-1">
                                <h2 className="text-2xl font-serif text-white mb-2">{profile.user.name}</h2>
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <MapPin className="w-4 h-4 text-gold" />
                                    <span>{profile.city?.name || "Sin ciudad"}, {profile.city?.country?.name || "Sin país"}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Users className="w-4 h-4" />
                                        <span>{connectionCount} conexiones</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        <span>Desde {new Date(profile.createdAt).getFullYear()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bio */}
                        {profile.bio && (
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-400 mb-2">Sobre mí</h3>
                                <p className="text-gray-300 leading-relaxed">{profile.bio}</p>
                            </div>
                        )}

                        {/* Dance Info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            <div>
                                <h3 className="text-sm font-medium text-gray-400 mb-2">Rol</h3>
                                <div className="inline-block px-3 py-1 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm">
                                    {profile.iAm === "LEADER" ? "Leader" : profile.iAm === "FOLLOWER" ? "Follower" : "Ambos"}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-400 mb-2">Nivel</h3>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < (profile.level === "BEGINNER" ? 1 : profile.level === "INTERMEDIATE" ? 3 : 5)
                                                ? "fill-gold text-gold"
                                                : "text-gray-700"
                                                }`}
                                        />
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500 mt-1">
                                    {profile.level === "BEGINNER" ? "Principiante" : profile.level === "INTERMEDIATE" ? "Intermedio" : "Avanzado"}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-400 mb-2">Buscando</h3>
                                <div className="inline-block px-3 py-1 bg-burgundy/10 border border-burgundy/30 rounded-full text-burgundy text-sm">
                                    {profile.lookingFor === "LEADER" ? "Leaders" : profile.lookingFor === "FOLLOWER" ? "Followers" : "Ambos"}
                                </div>
                            </div>
                        </div>

                        {/* Styles */}
                        {profile.styles && profile.styles.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-400 mb-3">Estilos</h3>
                                <div className="flex flex-wrap gap-2">
                                    {profile.styles.split(",").map((style: string) => (
                                        <span
                                            key={style.trim()}
                                            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
                                        >
                                            {style.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <div className="bg-secondary/30 border border-white/10 rounded-2xl p-6">
                            <h3 className="text-lg font-serif text-white mb-4">Acciones Rápidas</h3>
                            <div className="space-y-3">
                                <Button variant="goldOutline" className="w-full" asChild>
                                    <Link href="/search">Buscar Partners</Link>
                                </Button>
                                <Button variant="outline" className="w-full" asChild>
                                    <Link href="/events">Ver Eventos</Link>
                                </Button>
                                <Button variant="outline" className="w-full" asChild>
                                    <Link href="/me/settings">Configuración</Link>
                                </Button>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="bg-secondary/30 border border-white/10 rounded-2xl p-6">
                            <h3 className="text-lg font-serif text-white mb-4">Estadísticas</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-2xl font-bold text-gold">{connectionCount}</div>
                                    <div className="text-sm text-gray-500">Conexiones</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-gold">0</div>
                                    <div className="text-sm text-gray-500">Eventos asistidos</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
