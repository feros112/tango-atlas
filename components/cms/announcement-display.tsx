"use client"

import { useEffect, useState } from "react"
import { X, Info, AlertTriangle, CheckCircle, XCircle } from "lucide-react"

interface Announcement {
    id: string
    title: string
    message: string
    type: "info" | "warning" | "success" | "error"
    isDismissible: boolean
}

export function AnnouncementDisplay({ position }: { position: string }) {
    const [announcements, setAnnouncements] = useState<Announcement[]>([])
    const [dismissed, setDismissed] = useState<string[]>([])

    useEffect(() => {
        fetchAnnouncements()
        const stored = localStorage.getItem("dismissedAnnouncements")
        if (stored) setDismissed(JSON.parse(stored))
    }, [])

    async function fetchAnnouncements() {
        try {
            const res = await fetch(`/api/announcements?position=${position}`)
            const data = await res.json()
            setAnnouncements(data.announcements)
        } catch (err) {
            console.error("Error fetching announcements:", err)
        }
    }

    function dismiss(id: string) {
        const newDismissed = [...dismissed, id]
        setDismissed(newDismissed)
        localStorage.setItem("dismissedAnnouncements", JSON.stringify(newDismissed))
    }

    const typeStyles = {
        info: "bg-blue-500/10 border-blue-500/30 text-blue-400",
        warning: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
        success: "bg-green-500/10 border-green-500/30 text-green-400",
        error: "bg-rose-500/10 border-rose-500/30 text-rose-400",
    }

    const typeIcons = {
        info: Info,
        warning: AlertTriangle,
        success: CheckCircle,
        error: XCircle,
    }

    const visible = announcements.filter(a => !dismissed.includes(a.id))
    if (visible.length === 0) return null

    return (
        <div className="space-y-2">
            {visible.map((announcement) => {
                const Icon = typeIcons[announcement.type]
                return (
                    <div
                        key={announcement.id}
                        className={`relative border rounded-lg p-4 ${typeStyles[announcement.type]}`}
                    >
                        {announcement.isDismissible && (
                            <button
                                onClick={() => dismiss(announcement.id)}
                                className="absolute top-2 right-2 p-1 hover:bg-black/20 rounded"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <div className="flex items-start gap-3 pr-8">
                            <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-medium mb-1">{announcement.title}</h4>
                                <p className="text-sm opacity-90">{announcement.message}</p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
