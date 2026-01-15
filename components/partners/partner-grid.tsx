"use client"

import { useState, useEffect } from "react"
import { PartnerCard } from "./partner-card"
import { Loader2, Footprints } from "lucide-react"

interface PartnerGridProps {
    filters: any
}

export function PartnerGrid({ filters }: PartnerGridProps) {
    const [partners, setPartners] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchPartners = async () => {
            setLoading(true)
            setError(null)
            try {
                const queryParams = new URLSearchParams()
                if (filters.cityId) queryParams.append("cityId", filters.cityId)
                if (filters.role) queryParams.append("role", filters.role)
                if (filters.level?.length > 0) queryParams.append("level", filters.level.join(","))
                if (filters.styles?.length > 0) queryParams.append("styles", filters.styles.join(","))
                if (filters.dateStart) queryParams.append("date", filters.dateStart)

                const res = await fetch(`/api/partners/search?${queryParams.toString()}`)
                if (!res.ok) throw new Error("Error al obtener partners")

                const data = await res.json()
                setPartners(data.candidates || [])
            } catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchPartners()
    }, [filters])

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="w-10 h-10 text-gold animate-spin" />
                <p className="text-gray-500 font-serif animate-pulse">Buscando en la pista...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center">
                    <span className="text-3xl">⚠️</span>
                </div>
                <div className="text-center space-y-2">
                    <h3 className="text-white font-serif text-xl">No pudimos cargar los resultados</h3>
                    <p className="text-gray-500 text-sm max-w-md">
                        {error.includes("log in") ? (
                            <>Por favor <a href="/login" className="text-gold hover:underline">inicia sesión</a> para buscar partners de baile.</>
                        ) : error.includes("profile") ? (
                            <>Completa tu <a href="/onboarding" className="text-gold hover:underline">perfil de tango</a> primero.</>
                        ) : (
                            error
                        )}
                    </p>
                </div>
            </div>
        )
    }

    if (partners.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-6 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center border border-white/5">
                    <Footprints className="w-10 h-10 text-gray-700" />
                </div>
                <div className="space-y-2">
                    <h3 className="font-serif text-xl text-white">La pista está vacía</h3>
                    <p className="text-sm text-gray-500 max-w-xs mx-auto">
                        No encontramos partners con estos criterios en esta zona. Prueba ampliando tus filtros.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {partners.map((partner) => (
                <PartnerCard key={partner.userId} partner={partner} />
            ))}
        </div>
    )
}
