"use client"

import { cn } from "@/lib/utils"

const CATEGORIES = [
    { id: "all", label: "Todos" },
    { id: "MILONGA", label: "Milongas" },
    { id: "PRACTICA", label: "Prácticas" },
    { id: "FESTIVAL", label: "Festivales" },
    { id: "CLASS", label: "Clases" },
]

interface EventsFilterProps {
    activeCategory: string
    onCategoryChange: (id: string) => void
}

export function EventsFilter({ activeCategory, onCategoryChange }: EventsFilterProps) {
    return (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onCategoryChange(cat.id)}
                    className={cn(
                        "whitespace-nowrap px-6 py-2 rounded-full text-xs font-medium tracking-widest uppercase transition-all border",
                        activeCategory === cat.id
                            ? "bg-gold border-gold text-black shadow-[0_0_15px_rgba(197,160,89,0.3)]"
                            : "bg-secondary/20 border-white/5 text-gray-500 hover:border-white/20 hover:text-gray-300"
                    )}
                >
                    {cat.label}
                </button>
            ))}
        </div>
    )
}
