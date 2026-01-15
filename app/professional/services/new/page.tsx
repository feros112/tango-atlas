"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import {
    ChevronLeft,
    Loader2,
    Save,
    Sparkles,
    DollarSign,
    Info,
    CheckCircle2
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const CATEGORIES = [
    { id: "TEACHER", name: "Maestro / Clase" },
    { id: "DJ", name: "Musicalizador / DJ" },
    { id: "PHOTOGRAPHER", name: "Fotografía / Video" },
    { id: "GUIDE", name: "Guía de Tango / Asistente" },
    { id: "TAXI_DANCER", name: "Taxi Dancer" },
    { id: "OTHER", name: "Otro Servicio" },
]

export default function CreateServicePage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [formData, setFormData] = useState({
        category: "",
        title: "",
        description: "",
        price: "",
        currency: "USD",
        location: "",
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch("/api/marketplace/services", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    price: formData.price ? parseFloat(formData.price) : undefined
                })
            })

            if (res.ok) {
                setSuccess(true)
                setTimeout(() => router.push("/professional/dashboard"), 2000)
            }
        } catch (error) {
            console.error("Error creating service:", error)
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <div className="min-h-screen bg-charcoal flex items-center justify-center">
                <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8 text-gold" />
                    </div>
                    <h1 className="text-2xl font-serif text-white tracking-tight">¡Servicio Publicado con Éxito!</h1>
                    <p className="text-gray-500 text-sm">Redirigiendo a tu panel profesional...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto">

                    <Link href="/professional/dashboard" className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors mb-8 group">
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Volver al panel
                    </Link>

                    <div className="bg-secondary/10 border border-white/5 rounded-3xl p-8 md:p-12 space-y-10">
                        <div className="space-y-2">
                            <h1 className="text-3xl font-serif text-white">Publicar Nuevo Servicio</h1>
                            <p className="text-gray-500 text-sm">Define tu oferta profesional para la comunidad de Tango.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Categoría</Label>
                                    <Select
                                        onValueChange={(val) => setFormData(prev => ({ ...prev, category: val }))}
                                        required
                                    >
                                        <SelectTrigger className="bg-charcoal border-white/10 rounded-xl h-12 text-white">
                                            <SelectValue placeholder="Seleccionar categoría" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-charcoal border-white/10 text-white">
                                            {CATEGORIES.map(cat => (
                                                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Título del Servicio</Label>
                                    <Input
                                        placeholder="Ej: Clase Particular de Técnica Femenina"
                                        className="bg-charcoal border-white/10 rounded-xl h-12 text-white"
                                        required
                                        value={formData.title}
                                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Descripción Detallada</Label>
                                <Textarea
                                    placeholder="Describe lo que incluyes, tu experiencia, y cualquier detalle relevante para el cliente..."
                                    className="bg-charcoal border-white/10 rounded-2xl min-h-[150px] text-white p-4"
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                />
                                <p className="text-[10px] text-gray-600 flex items-center gap-1.5 px-1 py-1">
                                    <Info className="w-3 h-3" />
                                    Sé claro sobre la duración y el formato (presencial u online).
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Precio</Label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                        <Input
                                            type="number"
                                            placeholder="0.00"
                                            className="bg-charcoal border-white/10 rounded-xl h-12 text-white pl-10"
                                            value={formData.price}
                                            onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Moneda</Label>
                                    <Select
                                        defaultValue="USD"
                                        onValueChange={(val) => setFormData(prev => ({ ...prev, currency: val }))}
                                    >
                                        <SelectTrigger className="bg-charcoal border-white/10 rounded-xl h-12 text-white">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-charcoal border-white/10 text-white">
                                            <SelectItem value="USD">USD</SelectItem>
                                            <SelectItem value="EUR">EUR</SelectItem>
                                            <SelectItem value="ARS">ARS</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Ubicación</Label>
                                    <Input
                                        placeholder="Ej: Buenos Aires / Online"
                                        className="bg-charcoal border-white/10 rounded-xl h-12 text-white"
                                        value={formData.location}
                                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5">
                                <Button
                                    type="submit"
                                    variant="gold"
                                    className="w-full h-14 font-black uppercase tracking-widest gap-2 shadow-[0_0_30px_rgba(197,160,89,0.2)]"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5" />
                                            Publicar Servicio
                                        </>
                                    )}
                                </Button>
                            </div>

                        </form>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    )
}
