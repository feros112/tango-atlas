"use client"

import Link from "next/link"
import { ExternalLink } from "lucide-react"

export function AdvertisingBanner() {
    return (
        <section className="py-16 bg-gradient-to-r from-burgundy/10 via-gold/5 to-burgundy/10 border-y border-white/5">
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto">
                    {/* Banner Container */}
                    <div className="relative bg-secondary/50 border border-white/10 rounded-2xl p-8 md:p-12 overflow-hidden">
                        {/* Decorative Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-50" />

                        {/* Content */}
                        <div className="relative z-10 text-center space-y-6">
                            <div className="inline-block px-4 py-1 bg-gold/20 border border-gold/30 rounded-full">
                                <span className="text-gold text-sm font-medium">Espacio Publicitario Disponible</span>
                            </div>

                            <h3 className="font-serif text-3xl md:text-4xl text-white">
                                Conecta con la Comunidad Global de Tango
                            </h3>

                            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                                Promociona tu escuela, milonga, festival o producto a miles de bailarines apasionados en más de 50 ciudades.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                                <Link
                                    href="mailto:advertising@tangoatlas.com?subject=Consulta%20Publicitaria"
                                    className="inline-flex items-center gap-2 px-8 py-3 bg-gold hover:bg-gold/90 text-charcoal font-medium rounded-lg transition-colors"
                                >
                                    Consultar Espacios Publicitarios
                                    <ExternalLink className="w-4 h-4" />
                                </Link>

                                <span className="text-sm text-gray-500">
                                    Desde $299/mes • Alcance global
                                </span>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
                                <div>
                                    <div className="text-2xl font-bold text-gold">50+</div>
                                    <div className="text-sm text-gray-500">Ciudades</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-gold">10K+</div>
                                    <div className="text-sm text-gray-500">Bailarines</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-gold">100K+</div>
                                    <div className="text-sm text-gray-500">Visitas/mes</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-6 text-center">
                        <p className="text-xs text-gray-600">
                            Opciones disponibles: Banner homepage, Newsletter, Eventos destacados, Perfiles patrocinados
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
