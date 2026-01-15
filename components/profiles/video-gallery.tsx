"use client"

import { useState } from "react"
import { Play, PlayCircle, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface VideoGalleryProps {
    videoLinks: string // Comma separated
}

export function VideoGallery({ videoLinks }: VideoGalleryProps) {
    const urls = videoLinks.split(",").map(u => u.trim()).filter(Boolean)

    if (urls.length === 0) return null

    const getEmbedUrl = (url: string) => {
        if (url.includes("youtube.com") || url.includes("youtu.be")) {
            const id = url.includes("v=") ? url.split("v=")[1].split("&")[0] : url.split("/").pop()
            return `https://www.youtube.com/embed/${id}`
        }
        if (url.includes("instagram.com")) {
            // Instagram doesn't easily allow iframe embeds without dev tokens, 
            // but we can show a placeholder that links out or use their oEmbed
            return null
        }
        return null
    }

    return (
        <div className="space-y-4">
            <h3 className="font-serif text-lg text-gold flex items-center gap-2">
                <PlayCircle className="w-5 h-5" />
                Videos de Baile
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {urls.map((url, idx) => {
                    const embed = getEmbedUrl(url)
                    return (
                        <div key={idx} className="group relative aspect-video bg-black/40 rounded-lg overflow-hidden border border-white/5">
                            {embed ? (
                                <iframe
                                    src={embed}
                                    className="w-full h-full border-0"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                                    <div className="w-12 h-12 bg-burgundy/20 rounded-full flex items-center justify-center text-burgundy">
                                        <Play className="w-6 h-6 fill-current" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">Ver en plataforma externa</p>
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gold text-xs hover:underline flex items-center justify-center gap-1 mt-1"
                                        >
                                            {url.includes("instagram") ? "Instagram" : "Enlace Externo"}
                                            <ExternalLink className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
