"use client"

import { useState, useEffect } from "react"
import { Bell, BellOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

// In a real app, generate these using `web-push generate-vapid-keys`
const VAPID_PUBLIC_KEY = "BEl62_9A_C9D92u3B8nS9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6S9Vf1N6"

export function NotificationManager() {
    const [status, setStatus] = useState<"unsupported" | "prompt" | "granted" | "denied" | "loading">("loading")

    useEffect(() => {
        if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
            setStatus("unsupported")
            return
        }

        checkPermission()
    }, [])

    const checkPermission = async () => {
        if (Notification.permission === "granted") {
            setStatus("granted")
        } else if (Notification.permission === "denied") {
            setStatus("denied")
        } else {
            setStatus("prompt")
        }
    }

    const urlBase64ToUint8Array = (base64String: string) => {
        const padding = "=".repeat((4 - (base64String.length % 4)) % 4)
        const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/")
        const rawData = window.atob(base64)
        const outputArray = new Uint8Array(rawData.length)
        for (let i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i)
        }
        return outputArray
    }

    const subscribe = async () => {
        setStatus("loading")
        try {
            const permission = await Notification.requestPermission()
            if (permission !== "granted") {
                setStatus("denied")
                return
            }

            const registration = await navigator.serviceWorker.ready
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
            })

            // Send to backend
            const res = await fetch("/api/notifications/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(subscription)
            })

            if (res.ok) {
                setStatus("granted")
            } else {
                throw new Error("Failed to subscribe")
            }
        } catch (error) {
            console.error("Push Subscription Error:", error)
            setStatus("prompt")
        }
    }

    if (status === "unsupported") return null

    return (
        <div className="flex items-center gap-4 p-4 border border-white/5 bg-secondary/20 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-gold" />
            </div>
            <div className="flex-1">
                <h4 className="text-sm font-bold text-white">Notificaciones en tiempo real</h4>
                <p className="text-xs text-gray-400">Recibe alertas de nuevos matches y milongas.</p>
            </div>
            {status === "granted" ? (
                <div className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase rounded-full border border-green-500/20">
                    Activado
                </div>
            ) : status === "denied" ? (
                <BellOff className="w-5 h-5 text-destructive" />
            ) : (
                <Button variant="gold" size="sm" onClick={subscribe} disabled={status === "loading"}>
                    {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : "Activar"}
                </Button>
            )}
        </div>
    )
}
