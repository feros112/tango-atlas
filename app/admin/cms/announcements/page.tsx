"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, Edit, Trash2, Eye, EyeOff, Loader2, Info, AlertTriangle, CheckCircle, XCircle } from "lucide-react"

interface Announcement {
    id: string
    title: string
    message: string
    type: string
    position: string
    isActive: boolean
    isDismissible: boolean
    createdAt: string
    creator: {
        name: string
        email: string
    }
}

export default function AnnouncementsPage() {
    const router = useRouter()
    const [announcements, setAnnouncements] = useState<Announcement[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchAnnouncements()
    }, [])

    async function fetchAnnouncements() {
        try {
            const res = await fetch("/api/admin/cms/announcements")
            if (!res.ok) throw new Error("Failed to fetch announcements")
            const data = await res.json()
            setAnnouncements(data.announcements)
        } catch (err) {
            setError("Error al cargar anuncios")
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    async function toggleAnnouncement(id: string) {
        try {
            const res = await fetch(`/api/admin/cms/announcements/${id}/toggle`, {
                method: "PATCH",
            })
            if (!res.ok) throw new Error("Failed to toggle announcement")
            await fetchAnnouncements()
        } catch (err) {
            console.error("Error toggling announcement:", err)
        }
    }

    async function deleteAnnouncement(id: string) {
        if (!confirm("¿Estás seguro de eliminar este anuncio?")) return

        try {
            const res = await fetch(`/api/admin/cms/announcements/${id}`, {
                method: "DELETE",
            })
            if (!res.ok) throw new Error("Failed to delete announcement")
            await fetchAnnouncements()
        } catch (err) {
            console.error("Error deleting announcement:", err)
        }
    }

    const typeIcons = {
        info: Info,
        warning: AlertTriangle,
        success: CheckCircle,
        error: XCircle,
    }

    const typeColors = {
        info: "bg-blue-500/10 border-blue-500/30 text-blue-400",
        warning: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
        success: "bg-green-500/10 border-green-500/30 text-green-400",
        error: "bg-rose-500/10 border-rose-500/30 text-rose-400",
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
                    <h1 className="text-3xl font-serif text-white mb-2">Gestión de Anuncios</h1>
                    <p className="text-gray-400">Administra los anuncios globales del sitio</p>
                </div>
                <Button variant="gold" asChild>
                    <Link href="/admin/cms/announcements/new">
                        <Plus className="w-4 h-4 mr-2" />
                        Crear Anuncio
                    </Link>
                </Button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-rose-500/10 border border-rose-500/50 text-rose-500 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            {/* Announcements List */}
            {announcements.length === 0 ? (
                <div className="bg-secondary/30 border border-white/10 rounded-xl p-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-8 h-8 text-gold" />
                    </div>
                    <h3 className="text-xl font-serif text-white mb-2">No hay anuncios todavía</h3>
                    <p className="text-gray-400 mb-6">Crea tu primer anuncio global para comenzar</p>
                    <Button variant="goldOutline" asChild>
                        <Link href="/admin/cms/announcements/new">
                            <Plus className="w-4 h-4 mr-2" />
                            Crear Primer Anuncio
                        </Link>
                    </Button>
                </div>
            ) : (
                <div className="space-y-4">
                    {announcements.map((announcement) => {
                        const Icon = typeIcons[announcement.type as keyof typeof typeIcons] || Info
                        const colorClass = typeColors[announcement.type as keyof typeof typeColors] || typeColors.info

                        return (
                            <div
                                key={announcement.id}
                                className="bg-secondary/30 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors"
                            >
                                <div className="flex items-start gap-6">
                                    {/* Icon */}
                                    <div className={`w-12 h-12 rounded-lg ${colorClass} flex items-center justify-center flex-shrink-0`}>
                                        <Icon className="w-6 h-6" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <h3 className="text-lg font-medium text-white mb-1">{announcement.title}</h3>
                                                <p className="text-sm text-gray-400 line-clamp-2">{announcement.message}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {announcement.isActive ? (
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
                                            <span>Tipo: <span className="text-gray-400">{announcement.type}</span></span>
                                            <span>•</span>
                                            <span>Posición: <span className="text-gray-400">{announcement.position}</span></span>
                                            <span>•</span>
                                            <span>Por: <span className="text-gray-400">{announcement.creator.name}</span></span>
                                            {announcement.isDismissible && (
                                                <>
                                                    <span>•</span>
                                                    <span className="text-gray-400">Dismissible</span>
                                                </>
                                            )}
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => toggleAnnouncement(announcement.id)}
                                            >
                                                {announcement.isActive ? (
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
                                                <Link href={`/admin/cms/announcements/${announcement.id}/edit`}>
                                                    <Edit className="w-4 h-4 mr-2" />
                                                    Editar
                                                </Link>
                                            </Button>

                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => deleteAnnouncement(announcement.id)}
                                                className="text-rose-400 hover:text-rose-300 hover:border-rose-500/50"
                                            >
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                Eliminar
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
