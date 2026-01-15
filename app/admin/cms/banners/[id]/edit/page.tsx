"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Loader2 } from "lucide-react"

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
}

export default function EditBannerPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const [banner, setBanner] = useState<Banner | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchBanner()
    }, [])

    async function fetchBanner() {
        try {
            const res = await fetch(`/api/admin/cms/banners/${params.id}`)
            if (!res.ok) throw new Error("Failed to fetch banner")
            const data = await res.json()
            setBanner(data.banner)
        } catch (err) {
            setError("Error al cargar banner")
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setSaving(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        const data = {
            title: formData.get("title") as string,
            description: formData.get("description") as string,
            imageUrl: formData.get("imageUrl") as string,
            ctaText: formData.get("ctaText") as string,
            ctaLink: formData.get("ctaLink") as string,
            position: formData.get("position") as string,
            priority: parseInt(formData.get("priority") as string) || 0,
            isActive: formData.get("isActive") === "on",
            targetRoles: formData.get("targetRoles") as string,
        }

        try {
            const res = await fetch(`/api/admin/cms/banners/${params.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (!res.ok) {
                const errorData = await res.json()
                throw new Error(errorData.error || "Failed to update banner")
            }

            router.push("/admin/cms/banners")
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

    if (!banner) {
        return (
            <div className="p-8">
                <div className="bg-rose-500/10 border border-rose-500/50 text-rose-500 px-4 py-3 rounded-lg">
                    Banner no encontrado
                </div>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-4xl">
            {/* Header */}
            <div className="mb-8">
                <Link
                    href="/admin/cms/banners"
                    className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Volver a Banners
                </Link>
                <h1 className="text-3xl font-serif text-white mb-2">Editar Banner</h1>
                <p className="text-gray-400">Actualiza la información del banner</p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-rose-500/10 border border-rose-500/50 text-rose-500 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-secondary/30 border border-white/10 rounded-xl p-6 space-y-6">
                    {/* Title */}
                    <div>
                        <Label htmlFor="title" className="text-white">Título *</Label>
                        <Input
                            id="title"
                            name="title"
                            required
                            defaultValue={banner.title}
                            placeholder="Ej: Espacio Publicitario Disponible"
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <Label htmlFor="description" className="text-white">Descripción</Label>
                        <Textarea
                            id="description"
                            name="description"
                            defaultValue={banner.description || ""}
                            placeholder="Descripción del banner..."
                            rows={3}
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                    </div>

                    {/* Image URL */}
                    <div>
                        <Label htmlFor="imageUrl" className="text-white">URL de Imagen</Label>
                        <Input
                            id="imageUrl"
                            name="imageUrl"
                            type="url"
                            defaultValue={banner.imageUrl || ""}
                            placeholder="https://ejemplo.com/imagen.jpg"
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                        {banner.imageUrl && (
                            <div className="mt-3">
                                <img
                                    src={banner.imageUrl}
                                    alt="Preview"
                                    className="w-full max-w-md h-32 object-cover rounded-lg"
                                />
                            </div>
                        )}
                    </div>

                    {/* CTA Text & Link */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="ctaText" className="text-white">Texto del Botón</Label>
                            <Input
                                id="ctaText"
                                name="ctaText"
                                defaultValue={banner.ctaText || ""}
                                placeholder="Ej: Contactar"
                                className="mt-2 bg-secondary/50 border-white/10"
                            />
                        </div>
                        <div>
                            <Label htmlFor="ctaLink" className="text-white">Link del Botón</Label>
                            <Input
                                id="ctaLink"
                                name="ctaLink"
                                type="url"
                                defaultValue={banner.ctaLink || ""}
                                placeholder="https://ejemplo.com"
                                className="mt-2 bg-secondary/50 border-white/10"
                            />
                        </div>
                    </div>

                    {/* Position & Priority */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="position" className="text-white">Posición *</Label>
                            <select
                                id="position"
                                name="position"
                                required
                                defaultValue={banner.position}
                                className="mt-2 w-full px-3 py-2 bg-secondary/50 border border-white/10 rounded-lg text-white"
                            >
                                <option value="homepage_top">Homepage - Superior</option>
                                <option value="homepage_middle">Homepage - Medio</option>
                                <option value="sidebar">Sidebar</option>
                            </select>
                        </div>
                        <div>
                            <Label htmlFor="priority" className="text-white">Prioridad</Label>
                            <Input
                                id="priority"
                                name="priority"
                                type="number"
                                defaultValue={banner.priority}
                                placeholder="0"
                                className="mt-2 bg-secondary/50 border-white/10"
                            />
                        </div>
                    </div>

                    {/* Target Roles */}
                    <div>
                        <Label htmlFor="targetRoles" className="text-white">Roles Objetivo</Label>
                        <Input
                            id="targetRoles"
                            name="targetRoles"
                            defaultValue={banner.targetRoles}
                            placeholder="USER,PRO,ORGANIZER,ADMIN"
                            className="mt-2 bg-secondary/50 border-white/10"
                        />
                    </div>

                    {/* Active Checkbox */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="isActive"
                            name="isActive"
                            defaultChecked={banner.isActive}
                            className="w-4 h-4 rounded border-white/10 bg-secondary/50"
                        />
                        <Label htmlFor="isActive" className="text-white cursor-pointer">
                            Banner activo
                        </Label>
                    </div>
                </div>

                {/* Actions */}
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
                        <Link href="/admin/cms/banners">Cancelar</Link>
                    </Button>
                </div>
            </form>
        </div>
    )
}
