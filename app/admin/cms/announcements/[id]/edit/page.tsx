"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Loader2 } from "lucide-react"

export default function EditAnnouncementPage() {
    const router = useRouter()
    const { id } = useParams()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        title: "",
        message: "",
        type: "info",
        position: "navbar",
        isActive: true,
        isDismissible: true,
        targetRoles: "USER,PRO,ORGANIZER,ADMIN"
    })

    useEffect(() => {
        if (id) {
            fetchAnnouncement()
        }
    }, [id])

    async function fetchAnnouncement() {
        try {
            const res = await fetch(`/api/admin/cms/announcements/${id}`)
            if (!res.ok) throw new Error("Failed to fetch announcement")
            const data = await res.json()
            const a = data.announcement
            setFormData({
                title: a.title,
                message: a.message,
                type: a.type,
                position: a.position,
                isActive: a.isActive,
                isDismissible: a.isDismissible,
                targetRoles: a.targetRoles
            })
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setSaving(true)
        setError(null)

        try {
            const res = await fetch(`/api/admin/cms/announcements/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            if (!res.ok) {
                const errorData = await res.json()
                throw new Error(errorData.error || "Failed to update announcement")
            }

            router.push("/admin/cms/announcements")
            router.refresh()
        } catch (err: any) {
            setError(err.message)
            setSaving(false)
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
        <div className="p-8 max-w-4xl">
            <div className="mb-8">
                <Link
                    href="/admin/cms/announcements"
                    className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Volver a Anuncios
                </Link>
                <h1 className="text-3xl font-serif text-white mb-2">Editar Anuncio</h1>
                <p className="text-gray-400">Actualiza los detalles del anuncio</p>
            </div>

            {error && (
                <div className="bg-rose-500/10 border border-rose-500/50 text-rose-500 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-secondary/30 border border-white/10 rounded-xl p-6 space-y-6">
                    <div>
                        <Label htmlFor="title" className="text-white">Título *</Label>
                        <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            placeholder="Ej: Mantenimiento Programado"
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                    </div>

                    <div>
                        <Label htmlFor="message" className="text-white">Mensaje *</Label>
                        <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                            placeholder="El sitio estará en mantenimiento el domingo..."
                            rows={4}
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="type" className="text-white">Tipo *</Label>
                            <select
                                id="type"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                required
                                className="mt-2 w-full px-3 py-2 bg-secondary/50 border border-white/10 rounded-lg text-white"
                            >
                                <option value="info">Info (Azul)</option>
                                <option value="warning">Advertencia (Amarillo)</option>
                                <option value="success">Éxito (Verde)</option>
                                <option value="error">Error (Rojo)</option>
                            </select>
                        </div>
                        <div>
                            <Label htmlFor="position" className="text-white">Posición *</Label>
                            <select
                                id="position"
                                value={formData.position}
                                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                required
                                className="mt-2 w-full px-3 py-2 bg-secondary/50 border border-white/10 rounded-lg text-white"
                            >
                                <option value="navbar">Navbar</option>
                                <option value="homepage_hero">Homepage Hero</option>
                                <option value="global_banner">Banner Global</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="targetRoles" className="text-white">Roles Objetivo</Label>
                        <Input
                            id="targetRoles"
                            value={formData.targetRoles}
                            onChange={(e) => setFormData({ ...formData, targetRoles: e.target.value })}
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="isDismissible"
                                checked={formData.isDismissible}
                                onChange={(e) => setFormData({ ...formData, isDismissible: e.target.checked })}
                                className="w-4 h-4 rounded border-white/10 bg-secondary/50"
                            />
                            <Label htmlFor="isDismissible" className="text-white cursor-pointer">
                                Permitir cerrar (dismissible)
                            </Label>
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="isActive"
                                checked={formData.isActive}
                                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                className="w-4 h-4 rounded border-white/10 bg-secondary/50"
                            />
                            <Label htmlFor="isActive" className="text-white cursor-pointer">
                                Activar anuncio inmediatamente
                            </Label>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Button type="submit" variant="gold" disabled={saving}>
                        {saving ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Guardando...
                            </>
                        ) : (
                            "Guardar Cambios"
                        )}
                    </Button>
                    <Button type="button" variant="outline" asChild>
                        <Link href="/admin/cms/announcements">Cancelar</Link>
                    </Button>
                </div>
            </form>
        </div>
    )
}
