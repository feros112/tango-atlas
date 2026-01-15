"use client"

import { useState } from "react"
import { MapPin, SlidersHorizontal, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { AdvancedFilters } from "./advanced-filters"
import { useSession } from "next-auth/react"

interface SearchHeaderProps {
    filters: any
    setFilters: (filters: any) => void
}

export function SearchHeader({ filters, setFilters }: SearchHeaderProps) {
    const [showCityDropdown, setShowCityDropdown] = useState(false)

    // Major tango cities worldwide
    const TANGO_CITIES = [
        { id: "buenos-aires", name: "Buenos Aires", country: "Argentina" },
        { id: "berlin", name: "Berlín", country: "Alemania" },
        { id: "paris", name: "París", country: "Francia" },
        { id: "new-york", name: "Nueva York", country: "USA" },
        { id: "madrid", name: "Madrid", country: "España" },
        { id: "barcelona", name: "Barcelona", country: "España" },
        { id: "milan", name: "Milán", country: "Italia" },
        { id: "london", name: "Londres", country: "Reino Unido" },
        { id: "tokyo", name: "Tokio", country: "Japón" },
        { id: "moscow", name: "Moscú", country: "Rusia" },
        { id: "istanbul", name: "Estambul", country: "Turquía" },
        { id: "seoul", name: "Seúl", country: "Corea del Sur" },
        { id: "mexico-city", name: "Ciudad de México", country: "México" },
        { id: "bogota", name: "Bogotá", country: "Colombia" },
        { id: "santiago", name: "Santiago", country: "Chile" },
        { id: "montevideo", name: "Montevideo", country: "Uruguay" },
        { id: "sao-paulo", name: "São Paulo", country: "Brasil" },
        { id: "lisbon", name: "Lisboa", country: "Portugal" },
        { id: "vienna", name: "Viena", country: "Austria" },
        { id: "amsterdam", name: "Ámsterdam", country: "Países Bajos" },
    ]

    const [selectedCity, setSelectedCity] = useState(TANGO_CITIES[0])

    const handleRoleChange = (role: string) => {
        setFilters({ ...filters, role })
    }

    const handleCityChange = (city: typeof TANGO_CITIES[0]) => {
        setSelectedCity(city)
        setFilters({ ...filters, cityId: city.id })
        setShowCityDropdown(false)
    }

    const { data: session } = useSession()
    // @ts-ignore
    const isPremium = session?.user?.subscriptionTier === "PRO" || session?.user?.subscriptionTier === "ORGANIZER" || session?.user?.role === "ADMIN"

    return (
        <div className="sticky top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-4 border-b border-white/5">
            <div className="flex flex-col gap-4">

                {/* City Selector & Filters */}
                <div className="flex items-center gap-2">
                    {/* City Dropdown */}
                    <div className="relative flex-1">
                        <button
                            onClick={() => setShowCityDropdown(!showCityDropdown)}
                            className="w-full h-12 px-4 bg-secondary/30 border border-white/10 text-white rounded-full hover:border-white/20 transition-colors flex items-center justify-between"
                        >
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-gold" />
                                <span className="text-sm">{selectedCity.name}, {selectedCity.country}</span>
                            </div>
                            <ChevronDown className={cn(
                                "w-4 h-4 text-gray-500 transition-transform",
                                showCityDropdown && "rotate-180"
                            )} />
                        </button>

                        {showCityDropdown && (
                            <div className="absolute z-50 w-full mt-2 bg-secondary border border-white/10 rounded-xl shadow-2xl max-h-80 overflow-auto">
                                {TANGO_CITIES.map((city) => (
                                    <div
                                        key={city.id}
                                        className={cn(
                                            "px-4 py-3 hover:bg-white/5 cursor-pointer text-sm border-b border-white/5 last:border-0 transition-colors",
                                            selectedCity.id === city.id && "bg-gold/10 text-gold"
                                        )}
                                        onClick={() => handleCityChange(city)}
                                    >
                                        <div className="font-medium">{city.name}</div>
                                        <div className="text-xs text-gray-500">{city.country}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <AdvancedFilters
                        filters={filters}
                        setFilters={setFilters}
                        isPremium={isPremium}
                    />
                </div>

                {/* Quick Role Filters */}
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {[
                        { id: "BOTH", label: "Todos" },
                        { id: "LEADER", label: "Leaders" },
                        { id: "FOLLOWER", label: "Followers" }
                    ].map((role) => (
                        <button
                            key={role.id}
                            onClick={() => handleRoleChange(role.id)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border",
                                filters.role === role.id
                                    ? "bg-gold border-gold text-black shadow-[0_0_15px_rgba(197,160,89,0.3)]"
                                    : "bg-secondary/30 border-white/10 text-gray-400 hover:border-white/20"
                            )}
                        >
                            {role.label}
                        </button>
                    ))}
                </div>

            </div>
        </div>
    )
}
