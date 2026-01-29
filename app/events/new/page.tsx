"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Calendar,
    MapPin,
    Type,
    FileText,
    Loader2,
    ChevronRight,
    CalendarPlus
} from "lucide-react"

export default function NewEventPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [cities, setCities] = useState<any[]>([])
    const [searchCity, setSearchCity] = useState("")
    const [selectedCity, setSelectedCity] = useState<any>(null)
    const [form, setForm] = useState({
        title: "",
        type: "Milonga",
        startsAt: "",
        description: "",
        cityId: ""
    })

    useEffect(() => {
        if (searchCity.length >= 2) {
            fetch(`/api/cities?q=${searchCity}`)
                .then(res => res.json())
                .then(setCities)
        } else {
            setCities([])
        }
    }, [searchCity])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch("/api/events", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            })
            if (res.ok) {
                router.push("/events?status=pending")
            } else {
                const data = await res.json()
                alert(data.error || "Error al crear evento")
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16 font-sans">
            <Navbar />

            <main className="flex-1 container mx-auto max-w-2xl px-4 py-12">
                <div className="flex items-center gap-4 mb-10">
                    <div className="p-3 bg-burgundy/10 rounded-2xl ring-1 ring-burgundy/20">
                        <CalendarPlus className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-serif text-white tracking-tight">Publicar Nuevo Evento</h1>
                        <p className="text-gray-500 text-sm mt-1">Comparte tu milonga, clase o festival con la comunidad global.</p>
                    </div>
                </div>

                <Card className="glass-card bg-secondary/10 border-white/5 overflow-hidden">
                    <CardHeader className="border-b border-white/5 bg-white/5 p-8">
                        <CardTitle className="font-serif text-xl">Detalles del Evento</CardTitle>
                        <CardDescription>La información será revisada por el equipo antes de publicarse.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label className="text-gray-400 uppercase text-[10px] tracking-widest font-bold">Título del Evento</Label>
                                <div className="relative">
                                    <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50" />
                                    <Input
                                        required
                                        placeholder="Ej: Milonga Sentimiento @ El Abrazo"
                                        className="bg-white/5 border-white/10 pl-10 h-12 rounded-xl focus:ring-gold/20"
                                        value={form.title}
                                        onChange={e => setForm({ ...form, title: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-gray-400 uppercase text-[10px] tracking-widest font-bold">Categoría</Label>
                                    <select
                                        title="Categoría del Evento"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl h-12 px-4 text-sm text-gray-300 focus:outline-none focus:ring-2 ring-gold/20"
                                        value={form.type}
                                        onChange={e => setForm({ ...form, type: e.target.value })}
                                    >
                                        <option value="Milonga">Milonga</option>
                                        <option value="Class">Clase</option>
                                        <option value="Festival">Festival</option>
                                        <option value="Practice">Práctica</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-gray-400 uppercase text-[10px] tracking-widest font-bold">Fecha y Hora</Label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50" />
                                        <Input
                                            required
                                            type="datetime-local"
                                            className="bg-white/5 border-white/10 pl-10 h-12 rounded-xl focus:ring-gold/20 [color-scheme:dark]"
                                            value={form.startsAt}
                                            onChange={e => setForm({ ...form, startsAt: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-400 uppercase text-[10px] tracking-widest font-bold">Ciudad</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gold/50" />
                                    <Input
                                        placeholder="Buscar ciudad (ej: Buenos Aires)"
                                        className="bg-white/5 border-white/10 pl-10 h-12 rounded-xl focus:ring-gold/20"
                                        value={selectedCity ? `${selectedCity.name}, ${selectedCity.country.name}` : searchCity}
                                        onChange={e => {
                                            setSearchCity(e.target.value)
                                            if (selectedCity) setSelectedCity(null)
                                        }}
                                    />
                                    {cities.length > 0 && !selectedCity && (
                                        <div className="absolute z-50 w-full mt-2 bg-charcoal border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">
                                            {cities.map(city => (
                                                <button
                                                    key={city.id}
                                                    type="button"
                                                    className="w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors flex items-center justify-between group"
                                                    onClick={() => {
                                                        setSelectedCity(city)
                                                        setForm({ ...form, cityId: city.id })
                                                        setSearchCity("")
                                                    }}
                                                >
                                                    <span className="text-gray-300 group-hover:text-gold">{city.name}, {city.country.name}</span>
                                                    <ChevronRight className="w-4 h-4 text-gray-700" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-400 uppercase text-[10px] tracking-widest font-bold">Descripción / Detalles</Label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-3 w-4 h-4 text-gold/50" />
                                    <Textarea
                                        placeholder="Información sobre orquesta, TDJ, precios o código de vestimenta..."
                                        className="bg-white/5 border-white/10 pl-10 min-h-[120px] rounded-xl focus:ring-gold/20"
                                        value={form.description}
                                        onChange={e => setForm({ ...form, description: e.target.value })}
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={loading || !form.cityId}
                                className="w-full h-14 bg-gold hover:bg-gold/90 text-charcoal font-black text-lg rounded-xl shadow-xl shadow-gold/10 transition-all hover:scale-[1.01]"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Publicar Evento"}
                            </Button>

                            {!form.cityId && (
                                <p className="text-center text-[10px] text-burgundy font-bold uppercase tracking-widest">
                                    Debes seleccionar una ciudad de la lista para continuar
                                </p>
                            )}
                        </form>
                    </CardContent>
                </Card>
            </main>

            <Footer />
        </div>
    )
}
