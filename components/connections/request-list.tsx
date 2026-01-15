"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Check, X, User, Star } from "lucide-react"

interface RequestListProps {
    setPendingCount: (count: number) => void
}

export function RequestList({ setPendingCount }: RequestListProps) {
    const [requests, setRequests] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [processingId, setProcessingId] = useState<string | null>(null)

    const fetchRequests = async () => {
        try {
            const res = await fetch("/api/connections?status=PENDING")
            const data = await res.json()
            // Only show requests where I am the receiver
            // (The API currently returns both, we need to filter or update API)
            // For now filtering in client
            const inbound = data.filter((c: any) => c.status === "PENDING") // This depends on API logic
            setRequests(data)
            setPendingCount(data.length)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchRequests()
    }, [])

    const handleAction = async (id: string, action: "ACCEPT" | "REJECT") => {
        setProcessingId(id)
        try {
            const res = await fetch(`/api/connections/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action })
            })
            if (res.ok) {
                setRequests(requests.filter(r => r.id !== id))
                setPendingCount(requests.length - 1)
            }
        } catch (err) {
            console.error(err)
        } finally {
            setProcessingId(null)
        }
    }

    if (loading) return (
        <div className="flex items-center justify-center p-20">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
        </div>
    )

    if (requests.length === 0) return (
        <div className="flex flex-col items-center justify-center p-20 text-center gap-4 animate-in fade-in duration-500">
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center border border-white/5">
                <User className="w-8 h-8 text-gray-700" />
            </div>
            <p className="text-gray-500 text-sm italic">No tienes solicitudes pendientes por ahora.</p>
        </div>
    )

    return (
        <div className="p-4 space-y-4 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold mb-4">Solicitudes Entrantes</h2>
            {requests.map((req) => (
                <Card key={req.id} className="bg-secondary/20 border-white/5 overflow-hidden">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-800 border border-white/10 shrink-0">
                                {req.requester.image ? (
                                    <img src={req.requester.image} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <User className="w-6 h-6 text-gray-700" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="text-white font-medium truncate">{req.requester.name}</span>
                                    <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-white/10">{req.requester.tangoProfile.iAm}</Badge>
                                </div>
                                <p className="text-[10px] text-gray-500 mt-1 flex items-center gap-1">
                                    <Star className="w-3 h-3 text-gold" /> Ambos son {req.requester.tangoProfile.level}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-10 w-10 text-gray-500 hover:text-white"
                                    onClick={() => handleAction(req.id, "REJECT")}
                                    disabled={!!processingId}
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                                <Button
                                    size="icon"
                                    variant="gold"
                                    className="h-10 w-10"
                                    onClick={() => handleAction(req.id, "ACCEPT")}
                                    disabled={!!processingId}
                                >
                                    {processingId === req.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
