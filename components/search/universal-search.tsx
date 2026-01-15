"use client"

import { useState, useEffect, useRef } from "react"
import { Search, MapPin, Calendar, Star, Users, Briefcase, Loader2, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function UniversalSearch() {
    const [query, setQuery] = useState("")
    const [results, setResults] = useState<any>({ users: [], events: [], services: [] })
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const searchRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    useEffect(() => {
        if (query.length < 2) {
            setResults({ users: [], events: [], services: [] })
            return
        }

        const timer = setTimeout(async () => {
            setLoading(true)
            try {
                const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
                if (res.ok) {
                    setResults(await res.json())
                }
            } catch (error) {
                console.error("Search error:", error)
            } finally {
                setLoading(false)
            }
        }, 300)

        return () => clearTimeout(timer)
    }, [query])

    const closeSearch = () => {
        setOpen(false)
        setQuery("")
    }

    return (
        <div className="relative" ref={searchRef}>
            <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-gold transition-colors" />
                <Input
                    placeholder="Buscar bailarines, milongas o servicios..."
                    className="pl-10 h-10 w-[240px] md:w-[320px] bg-secondary/20 border-white/5 focus:border-gold/30 focus:ring-0 text-xs rounded-full transition-all"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setOpen(true)
                    }}
                    onFocus={() => setOpen(true)}
                />
                {query && (
                    <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                        <X className="w-3 h-3 text-gray-500 hover:text-white" />
                    </button>
                )}
            </div>

            {open && (query.length >= 2 || loading) && (
                <div className="absolute top-12 left-0 right-0 w-[320px] md:w-[480px] bg-charcoal border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[100] animate-in fade-in slide-in-from-top-2">
                    <div className="max-h-[80vh] overflow-y-auto p-2 space-y-6">
                        {loading ? (
                            <div className="flex items-center justify-center p-8">
                                <Loader2 className="w-6 h-6 text-gold animate-spin" />
                            </div>
                        ) : results.users.length === 0 && results.events.length === 0 && results.services.length === 0 ? (
                            <div className="p-8 text-center text-gray-500 text-xs">No se encontraron resultados para "{query}"</div>
                        ) : (
                            <>
                                {/* Users */}
                                {results.users.length > 0 && (
                                    <div className="space-y-2">
                                        <div className="px-3 flex items-center justify-between">
                                            <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-600">Bailarines</h4>
                                            <Users className="w-3 h-3 text-gold/40" />
                                        </div>
                                        <div className="space-y-1">
                                            {results.users.map((user: any) => (
                                                <Link
                                                    key={user.id}
                                                    href={`/profiles/${user.id}`}
                                                    onClick={closeSearch}
                                                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
                                                >
                                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary flex-shrink-0">
                                                        {user.image && <img src={user.image} className="w-full h-full object-cover" />}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-sm font-bold text-white group-hover:text-gold transition-colors truncate">{user.name}</span>
                                                            {user.tangoProfile?.isVerified && <Star className="w-3 h-3 text-gold fill-gold" />}
                                                        </div>
                                                        <div className="flex items-center gap-2 text-[10px] text-gray-500 lowercase">
                                                            {user.tangoProfile?.city?.name || "Global"} • {user.tangoProfile?.level}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Events */}
                                {results.events.length > 0 && (
                                    <div className="space-y-2">
                                        <div className="px-3 flex items-center justify-between">
                                            <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-600">Eventos</h4>
                                            <Calendar className="w-3 h-3 text-gold/40" />
                                        </div>
                                        <div className="space-y-1">
                                            {results.events.map((event: any) => (
                                                <Link
                                                    key={event.id}
                                                    href={`/events/${event.id}`}
                                                    onClick={closeSearch}
                                                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-burgundy/20 flex items-center justify-center flex-shrink-0">
                                                        <Calendar className="w-5 h-5 text-burgundy" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-sm font-bold text-white group-hover:text-gold transition-colors truncate">{event.title}</span>
                                                            {event.isPromoted && <Badge className="bg-gold/10 text-gold text-[8px] h-4 border-none">TOP</Badge>}
                                                        </div>
                                                        <div className="text-[10px] text-gray-500">{event.city.name} • {new Date(event.startsAt).toLocaleDateString()}</div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Services */}
                                {results.services.length > 0 && (
                                    <div className="space-y-2">
                                        <div className="px-3 flex items-center justify-between">
                                            <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-600">Servicios</h4>
                                            <Briefcase className="w-3 h-3 text-gold/40" />
                                        </div>
                                        <div className="space-y-1">
                                            {results.services.map((service: any) => (
                                                <Link
                                                    key={service.id}
                                                    href={`/marketplace/services/${service.id}`}
                                                    onClick={closeSearch}
                                                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                                                        <Briefcase className="w-5 h-5 text-gold" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <span className="text-sm font-bold text-white group-hover:text-gold transition-colors block truncate">{service.title}</span>
                                                        <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-tighter">
                                                            {service.category} • por {service.user.name}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
