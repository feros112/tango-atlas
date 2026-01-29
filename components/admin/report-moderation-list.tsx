"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Gavel,
    CheckCircle2,
    Loader2,
    MessageSquare,
    Eye
} from "lucide-react"

export function ReportModerationList() {
    const [reports, setReports] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Mocking reports
        setTimeout(() => {
            setReports([
                {
                    id: "rep-1",
                    reporter: { name: "Maria Garcia" },
                    target: { name: "Carlos Rossi" },
                    reason: "Spam / Comportamiento inapropiado",
                    createdAt: new Date().toISOString()
                }
            ])
            setLoading(false)
        }, 800)
    }, [])

    const resolveReport = (id: string, action: string) => {
        alert(`Reporte ${id} resuelto con acción: ${action}`)
        setReports([])
    }

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="w-6 h-6 animate-spin text-burgundy" /></div>

    if (reports.length === 0) return (
        <div className="p-20 text-center border-2 border-dashed border-white/5 rounded-3xl bg-secondary/5">
            <CheckCircle2 className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <h3 className="text-lg font-serif text-white">No hay reportes pendientes</h3>
            <p className="text-gray-500 text-sm mt-1">La comunidad está operando bajo las normas.</p>
        </div>
    )

    return (
        <div className="space-y-4">
            {reports.map((report) => (
                <div key={report.id} className="bg-secondary/10 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-burgundy/40" />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Badge variant="destructive" className="bg-burgundy/20 text-burgundy border-burgundy/30">
                                    REPORTE CRÍTICO
                                </Badge>
                                <span className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">Ref: {report.id}</span>
                            </div>

                            <div>
                                <h4 className="text-white text-lg font-medium">
                                    {report.reporter.name} <span className="text-gray-500 font-light text-sm">reportó a</span> {report.target.name}
                                </h4>
                                <p className="text-sm text-gray-400 mt-1 italic">&ldquo;{report.reason}&rdquo;</p>
                            </div>

                            <div className="flex items-center gap-4 text-xs text-gray-600">
                                <div className="flex items-center gap-1.5 hover:text-blue-400 cursor-pointer transition-colors">
                                    <MessageSquare className="w-3.5 h-3.5" />
                                    <span>Ver logs de chat</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="border-white/10 text-gray-400 hover:text-white"
                                onClick={() => resolveReport(report.id, 'review')}
                            >
                                <Eye className="w-4 h-4 mr-2" /> Revisar
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                                onClick={() => resolveReport(report.id, 'resolve')}
                            >
                                <CheckCircle2 className="w-4 h-4 mr-2" /> Resolver
                            </Button>
                            <Button
                                variant="destructive"
                                size="sm"
                                className="bg-burgundy hover:bg-burgundy/90"
                                onClick={() => resolveReport(report.id, 'sanction')}
                            >
                                <Gavel className="w-4 h-4 mr-2" /> Sancionar
                            </Button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
