"use client"

import { Button } from "@/components/ui/button"
import { Loader2, ExternalLink, CheckCircle } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/components/ui/toast-provider"

export function StripeConnectButton() {
    const { showToast } = useToast()
    const [loading, setLoading] = useState(false)
    const [isConnected, setIsConnected] = useState(false)
    const [checkingStatus, setCheckingStatus] = useState(true)

    useEffect(() => {
        const checkStatus = async () => {
            try {
                const res = await fetch("/api/me/payout-status")
                const data = await res.json()
                if (data.isConnected) setIsConnected(true)
            } catch (e) {
                console.error(e)
            } finally {
                setCheckingStatus(false)
            }
        }
        checkStatus()
    }, [])

    const handleConnect = async () => {
        try {
            setLoading(true)
            const response = await fetch("/api/stripe/connect", {
                method: "POST",
            })

            if (!response.ok) throw new Error("Connection failed")

            const data = await response.json()
            window.location.href = data.url
        } catch (error) {
            console.error(error)
            showToast("error", "Error connecting to Stripe")
        } finally {
            setLoading(false)
        }
    }

    if (checkingStatus) {
        return <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
    }

    if (isConnected) {
        return (
            <div className="flex flex-col items-end gap-2">
                <span className="flex items-center gap-1 text-emerald-400 text-sm font-medium bg-emerald-900/20 px-3 py-1 rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    Conectado
                </span>
                <Button
                    variant="outline"
                    size="sm"
                    className="ml-4 border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/20"
                    onClick={handleConnect} // Re-use endpoint to get login link
                    disabled={loading}
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Administrar Pagos"}
                </Button>
            </div>
        )
    }

    return (
        <Button
            variant="default"
            onClick={handleConnect}
            disabled={loading}
            className="ml-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
        >
            {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
                <ExternalLink className="w-4 h-4 mr-2" />
            )}
            Conectar Stripe
        </Button>
    )
}
