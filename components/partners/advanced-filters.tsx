"use client"

import { useState } from "react"
import {
    Dialog, DialogContent, DialogHeader,
    DialogTitle, DialogTrigger, DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SlidersHorizontal, Gem, Check } from "lucide-react"
import { cn } from "@/lib/utils"

const LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED", "PRO"]
const STYLES = ["TANGO", "MILONGA", "VALS", "NEO", "ESCENARIO"]

interface AdvancedFiltersProps {
    filters: any
    setFilters: (filters: any) => void
    isPremium?: boolean
}

export function AdvancedFilters({ filters, setFilters, isPremium = false }: AdvancedFiltersProps) {
    const [tempFilters, setTempFilters] = useState({
        level: filters.level || [],
        styles: filters.styles || []
    })

    const toggleFilter = (key: 'level' | 'styles', value: string) => {
        const current = tempFilters[key]
        const next = current.includes(value)
            ? current.filter((v: string) => v !== value)
            : [...current, value]
        setTempFilters({ ...tempFilters, [key]: next })
    }

    const applyFilters = () => {
        setFilters({ ...filters, ...tempFilters })
    }

    const resetFilters = () => {
        const empty = { level: [], styles: [] }
        setTempFilters(empty)
        setFilters({ ...filters, ...empty })
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-white/10 bg-secondary/30 relative">
                    <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                    {(filters.level?.length > 0 || filters.styles?.length > 0) && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full text-[10px] flex items-center justify-center text-black font-bold border-2 border-background">
                            {filters.level.length + filters.styles.length}
                        </span>
                    )}
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-charcoal border-white/10 sm:max-w-[425px]">
                {!isPremium && (
                    <div className="absolute inset-0 z-50 bg-charcoal/60 backdrop-blur-[2px] rounded-lg flex flex-col items-center justify-center p-8 text-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                            <Gem className="w-8 h-8 text-gold animate-pulse" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-serif text-white">Filtros Tango Pro</h3>
                            <p className="text-sm text-gray-400">Actualiza tu cuenta para buscar por nivel y estilos específicos.</p>
                        </div>
                        <Button variant="gold" className="w-full font-bold uppercase tracking-tighter" asChild>
                            <a href="/pricing">Ver Planes Pro</a>
                        </Button>
                    </div>
                )}

                <DialogHeader>
                    <DialogTitle className="text-2xl font-serif text-white flex items-center gap-2">
                        Filtros Avanzados
                        {isPremium && <Gem className="w-5 h-5 text-gold" />}
                    </DialogTitle>
                </DialogHeader>

                <div className="py-6 space-y-8">
                    {/* Levels */}
                    <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold">Nivel de Baile</h4>
                        <div className="flex flex-wrap gap-2">
                            {LEVELS.map(level => (
                                <Badge
                                    key={level}
                                    variant="outline"
                                    className={cn(
                                        "px-3 py-1.5 cursor-pointer border-white/5 transition-all",
                                        tempFilters.level.includes(level)
                                            ? "bg-gold border-gold text-black"
                                            : "bg-secondary/20 text-gray-400 hover:border-white/20"
                                    )}
                                    onClick={() => toggleFilter('level', level)}
                                >
                                    {tempFilters.level.includes(level) && <Check className="w-3 h-3 mr-1" />}
                                    {level}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* Styles */}
                    <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold">Estilos Preferidos</h4>
                        <div className="flex flex-wrap gap-2">
                            {STYLES.map(style => (
                                <Badge
                                    key={style}
                                    variant="outline"
                                    className={cn(
                                        "px-3 py-1.5 cursor-pointer border-white/5 transition-all",
                                        tempFilters.styles.includes(style)
                                            ? "bg-burgundy border-burgundy text-white"
                                            : "bg-secondary/20 text-gray-400 hover:border-white/20"
                                    )}
                                    onClick={() => toggleFilter('styles', style)}
                                >
                                    {tempFilters.styles.includes(style) && <Check className="w-3 h-3 mr-1" />}
                                    {style}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>

                <DialogFooter className="flex gap-2 sm:justify-between border-t border-white/5 pt-6">
                    <Button variant="ghost" onClick={resetFilters} className="text-gray-500 hover:text-white">
                        Limpiar
                    </Button>
                    <DialogTrigger asChild>
                        <Button variant="gold" onClick={applyFilters} className="font-bold">
                            Aplicar Filtros
                        </Button>
                    </DialogTrigger>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
