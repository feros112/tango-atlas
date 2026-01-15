"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

interface Banner {
    id: string
    title: string
    description?: string
    imageUrl?: string
    ctaText?: string
    ctaLink?: string
    position: string
}

interface BannerDisplayProps {
    position: "homepage_top" | "homepage_middle" | "sidebar"
    userRole?: string
}

export function BannerDisplay({ position, userRole = "USER" }: BannerDisplayProps) {
    const [banners, setBanners] = useState<Banner[]>([])
    const [loading, setLoading] = useState(true)
    const [dismissedBanners, setDismissedBanners] = useState<string[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        fetchBanners()
        // Load dismissed banners from localStorage
        const dismissed = localStorage.getItem("dismissedBanners")
        if (dismissed) {
            setDismissedBanners(JSON.parse(dismissed))
        }
    }, [])

    // Auto-rotate carousel every 5 seconds
    useEffect(() => {
        const visibleBanners = banners.filter(b => !dismissedBanners.includes(b.id))
        if (visibleBanners.length <= 1) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % visibleBanners.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [banners, dismissedBanners])

    async function fetchBanners() {
        try {
            const res = await fetch(`/api/banners?position=${position}&role=${userRole}`)
            if (!res.ok) throw new Error("Failed to fetch banners")
            const data = await res.json()
            setBanners(data.banners)
        } catch (err) {
            console.error("Error fetching banners:", err)
        } finally {
            setLoading(false)
        }
    }

    function dismissBanner(bannerId: string) {
        const newDismissed = [...dismissedBanners, bannerId]
        setDismissedBanners(newDismissed)
        localStorage.setItem("dismissedBanners", JSON.stringify(newDismissed))

        // Reset index if current banner is dismissed
        const visibleBanners = banners.filter(b => !newDismissed.includes(b.id))
        if (currentIndex >= visibleBanners.length) {
            setCurrentIndex(0)
        }
    }

    function nextBanner() {
        const visibleBanners = banners.filter(b => !dismissedBanners.includes(b.id))
        setCurrentIndex((prev) => (prev + 1) % visibleBanners.length)
    }

    function prevBanner() {
        const visibleBanners = banners.filter(b => !dismissedBanners.includes(b.id))
        setCurrentIndex((prev) => (prev - 1 + visibleBanners.length) % visibleBanners.length)
    }

    if (loading || banners.length === 0) return null

    const visibleBanners = banners.filter(b => !dismissedBanners.includes(b.id))
    if (visibleBanners.length === 0) return null

    const currentBanner = visibleBanners[currentIndex]
    const showControls = visibleBanners.length > 1

    return (
        <div className="relative">
            {/* Main Banner */}
            <div className="relative bg-gradient-to-r from-burgundy/20 to-gold/20 border border-gold/30 rounded-xl overflow-hidden">
                {/* Dismiss Button */}
                <button
                    onClick={() => dismissBanner(currentBanner.id)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
                    aria-label="Cerrar"
                >
                    <X className="w-4 h-4 text-white" />
                </button>

                {/* Navigation Arrows */}
                {showControls && (
                    <>
                        <button
                            onClick={prevBanner}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
                            aria-label="Anterior"
                        >
                            <ChevronLeft className="w-6 h-6 text-white" />
                        </button>
                        <button
                            onClick={nextBanner}
                            className="absolute right-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
                            aria-label="Siguiente"
                        >
                            <ChevronRight className="w-6 h-6 text-white" />
                        </button>
                    </>
                )}

                <div className="flex flex-col md:flex-row items-center gap-6 p-6">
                    {/* Image */}
                    {currentBanner.imageUrl && (
                        <div className="w-full md:w-48 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                            <img
                                src={currentBanner.imageUrl}
                                alt={currentBanner.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-2xl font-serif text-white mb-2">{currentBanner.title}</h3>
                        {currentBanner.description && (
                            <p className="text-gray-300 mb-4">{currentBanner.description}</p>
                        )}
                        {currentBanner.ctaText && currentBanner.ctaLink && (
                            <Button
                                variant="goldOutline"
                                asChild
                                className="inline-flex"
                            >
                                <a
                                    href={currentBanner.ctaLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {currentBanner.ctaText}
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Carousel Indicators */}
            {showControls && (
                <div className="flex items-center justify-center gap-2 mt-4">
                    {visibleBanners.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`h-2 rounded-full transition-all ${index === currentIndex
                                    ? "w-8 bg-gold"
                                    : "w-2 bg-gray-600 hover:bg-gray-500"
                                }`}
                            aria-label={`Ir a banner ${index + 1}`}
                        />
                    ))}
                </div>
            )}

            {/* Banner Counter */}
            {showControls && (
                <div className="text-center mt-2 text-sm text-gray-500">
                    {currentIndex + 1} / {visibleBanners.length} anunciantes
                </div>
            )}
        </div>
    )
}
