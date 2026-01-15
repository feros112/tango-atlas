"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, Edit, Trash2, Eye, EyeOff, Loader2 } from "lucide-react"

interface Banner {
    id: string
    title: string
    description?: string
    imageUrl?: string
    ctaText?: string
    ctaLink?: string
    position: string
    priority: number
    isActive: boolean
    startDate?: string
    endDate?: string
    targetRoles: string
    createdAt: string
    creator: {
        name: string
        email: string
    }
}

export default function BannersPage() {
    const router = useRouter()
    const [banners, setBanners] = useState<Banner[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchBanners()
    }, [])

    async function fetchBanners() {
        try {
            const res = await fetch("/api/admin/cms/banners")
            if (!res.ok) throw new Error("Failed to fetch banners")
            const data = await res.json()
            setBanners(data.banners)
        } catch (err) {
            setError("Error al cargar banners")
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    async function toggleBanner(id: string) {
        try {
            const res = await fetch(`/api/admin/cms/banners/${id}/toggle`, {
                method: "PATCH",
            })
            if (!res.ok) throw new Error("Failed to toggle banner")
            await fetchBanners() // Refresh list
        } catch (err) {
            console.error("Error toggling banner:", err)
        }
    }

    async function deleteBanner(id: string) {
        if (!confirm("¿Estás seguro de eliminar este banner?")) return

        try {
            const res = await fetch(`/api/admin/cms/banners/${id}`, {
                method: "DELETE",
            })
            if (!res.ok) throw new Error("Failed to delete banner")
            await fetchBanners() // Refresh list
        } catch (err) {
            console.error("Error deleting banner:", err)
        }
    }

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center min-h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-gold" />
            </div>
        )
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-serif text-white mb-2">Gestión de Banners</h1>
                    <p className="text-gray-400">Administra los banners publicitarios del sitio</p>
                </div>
                <Button variant="gold" asChild>
                    <Link href="/admin/cms/banners/new">
                        <Plus className="w-4 h-4 mr-2" />
                        Crear Banner
                    </Link>
                </Button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-rose-500/10 border border-rose-500/50 text-rose-500 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            {/* Banners List */}
            {banners.length === 0 ? (
                <div className="bg-secondary/30 border border-white/10 rounded-xl p-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-8 h-8 text-gold" />
                    </div>
                    <h3 className="text-xl font-serif text-white mb-2">No hay banners todavía</h3>
                    <p className="text-gray-400 mb-6">Crea tu primer banner publicitario para comenzar</p>
                    <Button variant="goldOutline" asChild>
                        <Link href="/admin/cms/banners/new">
                            <Plus className="w-4 h-4 mr-2" />
                            Crear Primer Banner
                        </Link>
                    </Button>
                </div>
            ) : (
                <div className="space-y-4">
                    {banners.map((banner) => (
                        <div
                            key={banner.id}
                            className="bg-secondary/30 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors"
                        >
                            <div className="flex items-start gap-6">
                                {/* Image Preview */}
                                {banner.imageUrl && (
                                    <div className="w-32 h-20 rounded-lg bg-black/50 overflow-hidden flex-shrink-0">
                                        <img
                                            src={banner.imageUrl}
                                            alt={banner.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="text-lg font-medium text-white mb-1">{banner.title}</h3>
                                            {banner.description && (
                                                <p className="text-sm text-gray-400 line-clamp-2">{banner.description}</p>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {banner.isActive ? (
                                                <span className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-xs font-medium">
                                                    Activo
                                                </span>
                                            ) : (
                                                <span className="px-3 py-1 bg-gray-500/10 border border-gray-500/30 rounded-full text-gray-400 text-xs font-medium">
                                                    Inactivo
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Meta Info */}
                                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                                        <span>Posición: <span className="text-gray-400">{banner.position}</span></span>
                                        <span>•</span>
                                        <span>Prioridad: <span className="text-gray-400">{banner.priority}</span></span>
                                        <span>•</span>
                                        <span>Por: <span className="text-gray-400">{banner.creator.name}</span></span>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => toggleBanner(banner.id)}
                                        >
                                            {banner.isActive ? (
                                                <>
                                                    <EyeOff className="w-4 h-4 mr-2" />
                                                    Desactivar
                                                </>
                                            ) : (
                                                <>
                                                    <Eye className="w-4 h-4 mr-2" />
                                                    Activar
                                                </>
                                            )}
                                        </Button>

                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/admin/cms/banners/${banner.id}/edit`}>
                                                <Edit className="w-4 h-4 mr-2" />
                                                Editar
                                            </Link>
                                        </Button>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => deleteBanner(banner.id)}
                                            className="text-rose-400 hover:text-rose-300 hover:border-rose-500/50"
                                        >
                                            <Trash2 className="w-4 h-4 mr-2" />
                                            Eliminar
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
