"use client"

import { useState, useEffect } from "react"
import {
    Dialog, DialogContent, DialogHeader,
    DialogTitle, DialogDescription, DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MapPin, Calendar, Loader2, Info } from "lucide-react"

interface CreateTripDialogProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

export function CreateTripDialog({ isOpen, onClose, onSuccess }: CreateTripDialogProps) {
    const [cityQuery, setCityQuery] = useState("")
    const [cities, setCities] = useState<any[]>([])
    const [selectedCity, setSelectedCity] = useState<any>(null)
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [isPublic, setIsPublic] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (cityQuery.length < 2) {
            setCities([]);
            return;
        }
        const delayDebounce = setTimeout(async () => {
            const res = await fetch(`/api/cities?q=${cityQuery}`);
            const data = await res.json();
            setCities(data);
        }, 300);
        return () => clearTimeout(delayDebounce);
    }, [cityQuery]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedCity || !startDate || !endDate) return

        setLoading(true)
        setError(null)

        try {
            const res = await fetch("/api/trips", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    cityId: selectedCity.id,
                    startDate: new Date(startDate).toISOString(),
                    endDate: new Date(endDate).toISOString(),
                    isPublic
                })
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || "Error al crear el viaje")
            }

            onSuccess()
            // Reset form
            setSelectedCity(null)
            setCityQuery("")
            setStartDate("")
            setEndDate("")
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-secondary/90 backdrop-blur-xl border-white/10 text-white max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">Planear Nuevo Viaje</DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Cuéntanos a dónde vas para que la comunidad local te encuentre.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 py-4">

                    {/* City Search */}
                    <div className="space-y-2 relative">
                        <Label className="text-gray-300">¿A qué ciudad viajas?</Label>
                        <div className="relative group">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-burgundy" />
                            <Input
                                placeholder="Escribe el nombre de la ciudad..."
                                className="pl-10 bg-charcoal/50 border-white/5"
                                value={selectedCity ? `${selectedCity.name}, ${selectedCity.country.name}` : cityQuery}
                                onChange={(e) => {
                                    setCityQuery(e.target.value)
                                    setSelectedCity(null)
                                }}
                            />
                        </div>

                        {cities.length > 0 && !selectedCity && (
                            <div className="absolute z-50 w-full mt-1 bg-neutral-900 border border-white/10 rounded-xl shadow-2xl max-h-48 overflow-auto">
                                {cities.map((city) => (
                                    <div
                                        key={city.id}
                                        className="px-4 py-2 hover:bg-white/5 cursor-pointer text-sm"
                                        onClick={() => {
                                            setSelectedCity(city)
                                            setCityQuery("")
                                            setCities([])
                                        }}
                                    >
                                        {city.name}, <span className="text-gray-500">{city.country.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-gray-300 text-xs uppercase tracking-widest">Desde</Label>
                            <Input
                                type="date"
                                className="bg-charcoal/50 border-white/5 invert pr-2"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-300 text-xs uppercase tracking-widest">Hasta</Label>
                            <Input
                                type="date"
                                className="bg-charcoal/50 border-white/5 invert pr-2"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Visibility Toast/Info */}
                    <div className="p-3 bg-gold/5 border border-gold/10 rounded-lg flex gap-3">
                        <Info className="w-5 h-5 text-gold shrink-0" />
                        <p className="text-[10px] text-gray-400 leading-tight">
                            Tu perfil aparecerá como <span className="text-gold font-bold">Visitante</span> en las búsquedas de {selectedCity?.name || "la ciudad elegida"} durante estas fechas.
                        </p>
                    </div>

                    {error && <p className="text-xs text-destructive text-center">{error}</p>}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            className="text-gray-400 hover:text-white"
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            variant="gold"
                            disabled={loading || !selectedCity}
                            className="px-8 shadow-[0_0_15px_rgba(197,160,89,0.2)]"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                            Confirmar Viaje
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
