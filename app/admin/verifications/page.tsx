"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import {
    CheckCircle2,
    XCircle,
    Loader2,
    ExternalLink,
    User,
    Briefcase,
    FileText,
    Clock,
    Shield
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function AdminVerificationsPage() {
    const [verifications, setVerifications] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState("PENDING")
    const [actioningId, setActioningId] = useState<string | null>(null)
    const [rejectReason, setRejectReason] = useState("")
    const [showRejectModal, setShowRejectModal] = useState<string | null>(null)

    useEffect(() => {
        fetchVerifications()
    }, [filter])

    const fetchVerifications = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/admin/verifications?status=${filter}`)
            if (res.ok) {
                setVerifications(await res.json())
            }
        } catch (error) {
            console.error("Error fetching verifications:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleAction = async (userId: string, action: "APPROVE" | "REJECT") => {
        setActioningId(userId)
        try {
            const res = await fetch(`/api/admin/verifications/${userId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action,
                    reason: action === "REJECT" ? rejectReason : undefined
                })
            })

            if (res.ok) {
                setVerifications(prev => prev.filter(v => v.userId !== userId))
                setShowRejectModal(null)
                setRejectReason("")
            }
        } catch (error) {
            console.error("Error processing verification:", error)
        } finally {
            setActioningId(null)
        }
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-5xl mx-auto space-y-8">

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-serif text-white flex items-center gap-3">
                                <Shield className="w-8 h-8 text-gold" />
                                Verificaciones Profesionales
                            </h1>
                            <p className="text-gray-500 text-sm mt-1">Gestiona las solicitudes de verificación de la comunidad.</p>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex gap-2 border-b border-white/5 pb-4">
                        {["PENDING", "VERIFIED", "REJECTED"].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={cn(
                                    "px-6 py-2 rounded-t-xl text-xs font-bold uppercase tracking-widest transition-all",
                                    filter === status
                                        ? "bg-gold text-charcoal"
                                        : "bg-secondary/10 text-gray-500 hover:bg-secondary/20"
                                )}
                            >
                                {status === "PENDING" ? "Pendientes" : status === "VERIFIED" ? "Aprobadas" : "Rechazadas"}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-8 h-8 text-gold animate-spin" />
                            <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest">Cargando solicitudes...</p>
                        </div>
                    ) : verifications.length === 0 ? (
                        <Card className="bg-secondary/5 border-dashed border-white/5 p-16 text-center">
                            <Clock className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                            <p className="text-gray-500">No hay solicitudes en este estado.</p>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {verifications.map((verification) => (
                                <Card key={verification.userId} className="bg-secondary/10 border-white/5 overflow-hidden hover:border-white/10 transition-all">
                                    <CardContent className="p-6">
                                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                                            {/* Applicant Info */}
                                            <div className="flex items-start gap-4 flex-1">
                                                <div className="w-16 h-16 rounded-full overflow-hidden bg-charcoal flex-shrink-0 border-2 border-gold/20">
                                                    {verification.user.image ? (
                                                        <img src={verification.user.image} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full bg-secondary flex items-center justify-center">
                                                            <User className="w-8 h-8 text-gray-700" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-2 flex-1">
                                                    <div>
                                                        <h3 className="text-white font-bold text-lg">{verification.user.name}</h3>
                                                        <p className="text-gray-500 text-xs">{verification.user.email}</p>
                                                    </div>

                                                    {/* Professional Roles */}
                                                    {verification.professionalRoles && (
                                                        <div className="flex flex-wrap gap-2">
                                                            {verification.professionalRoles.split(",").map((role: string) => (
                                                                <Badge key={role} className="bg-gold/10 text-gold border-gold/20 text-[10px] uppercase tracking-widest">
                                                                    <Briefcase className="w-3 h-3 mr-1" />
                                                                    {role}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    )}

                                                    {/* Professional Bio */}
                                                    {verification.professionalBio && (
                                                        <div className="bg-white/5 p-4 rounded-xl border border-white/5 mt-3">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <FileText className="w-4 h-4 text-gray-500" />
                                                                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Bio Profesional</span>
                                                            </div>
                                                            <p className="text-sm text-gray-300 leading-relaxed italic">"{verification.professionalBio}"</p>
                                                        </div>
                                                    )}

                                                    {/* Verification Document */}
                                                    {verification.verificationDocument && (
                                                        <a
                                                            href={verification.verificationDocument}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-2 text-xs text-gold hover:text-gold/80 transition-colors mt-2"
                                                        >
                                                            <ExternalLink className="w-4 h-4" />
                                                            Ver documento de verificación
                                                        </a>
                                                    )}

                                                    <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold mt-2">
                                                        Solicitado el {new Date(verification.user.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            {filter === "PENDING" && (
                                                <div className="flex flex-col gap-2 lg:w-48">
                                                    <Button
                                                        variant="default"
                                                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest"
                                                        onClick={() => handleAction(verification.userId, "APPROVE")}
                                                        disabled={actioningId === verification.userId}
                                                    >
                                                        {actioningId === verification.userId ? (
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                        ) : (
                                                            <>
                                                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                                                Aprobar
                                                            </>
                                                        )}
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="border-rose-500 text-rose-500 hover:bg-rose-500/10 font-bold text-xs uppercase tracking-widest"
                                                        onClick={() => setShowRejectModal(verification.userId)}
                                                    >
                                                        <XCircle className="w-4 h-4 mr-2" />
                                                        Rechazar
                                                    </Button>
                                                </div>
                                            )}

                                            {filter !== "PENDING" && (
                                                <Badge className={cn(
                                                    "px-4 py-2 text-xs uppercase tracking-widest font-bold",
                                                    filter === "VERIFIED" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                                )}>
                                                    {filter === "VERIFIED" ? "Verificado" : "Rechazado"}
                                                </Badge>
                                            )}
                                        </div>

                                        {/* Reject Modal */}
                                        {showRejectModal === verification.userId && (
                                            <div className="mt-6 p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl space-y-4">
                                                <h4 className="text-sm font-bold text-white">Razón del rechazo (opcional)</h4>
                                                <Textarea
                                                    className="bg-charcoal border-white/5 text-white rounded-xl"
                                                    placeholder="Ej: El documento proporcionado no es válido. Por favor, sube una credencial oficial o link a tu portfolio profesional."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                    rows={3}
                                                />
                                                <div className="flex gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        className="flex-1 text-gray-500"
                                                        onClick={() => {
                                                            setShowRejectModal(null)
                                                            setRejectReason("")
                                                        }}
                                                    >
                                                        Cancelar
                                                    </Button>
                                                    <Button
                                                        variant="default"
                                                        className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-bold"
                                                        onClick={() => handleAction(verification.userId, "REJECT")}
                                                        disabled={actioningId === verification.userId}
                                                    >
                                                        {actioningId === verification.userId ? (
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                        ) : (
                                                            "Confirmar Rechazo"
                                                        )}
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                </div>
            </main>

            <Footer />
        </div>
    )
}
