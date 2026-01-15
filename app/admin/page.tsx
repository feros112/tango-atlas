"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    ShieldCheck,
    AlertTriangle,
    Users,
    Calendar,
    CheckCircle2,
    XCircle,
    Loader2,
    Eye,
    Hammer,
    Shield
} from "lucide-react"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { EventModerationList } from "@/components/admin/event-moderation-list"
import { ReportModerationList } from "@/components/admin/report-moderation-list"
import { UserManagementTable } from "@/components/admin/user-management-table"

export default function AdminPage() {
    const { data: session, status } = useSession()
    const router = useRouter()

    const [stats, setStats] = useState({
        pendingEvents: 0,
        unresolvedReports: 0,
        totalUsers: 0,
        pendingVerifications: 0
    })
    const [loadingStats, setLoadingStats] = useState(true)

    useEffect(() => {
        if (status === "unauthenticated" || (session?.user && (session.user as any).role === "USER")) {
            router.push("/")
        }
    }, [status, session, router])

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch("/api/admin/verifications?status=PENDING")
                if (res.ok) {
                    const data = await res.json()
                    setStats(prev => ({ ...prev, pendingVerifications: data.length }))
                }
            } catch (error) {
                console.error("Error fetching verification stats:", error)
            }
        }
        fetchStats()
        // Mocking other stats
        setStats(prev => ({
            ...prev,
            pendingEvents: 3,
            unresolvedReports: 1,
            totalUsers: 1240
        }))
        setLoadingStats(false)
    }, [])

    if (status === "loading" || (status === "authenticated" && (session?.user as any).role === "USER")) {
        return (
            <div className="min-h-screen bg-charcoal flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            {/* Staff Header Indicator */}
            <div className="bg-blue-900/40 border-b border-blue-500/20 py-2 px-4 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-blue-200">
                    Modo Administración / Staff
                </span>
            </div>

            <Navbar />

            <main className="flex-1 container mx-auto max-w-6xl px-4 py-8">

                <div className="flex items-center gap-4 mb-10">
                    <div className="p-3 bg-blue-500/10 rounded-2xl ring-1 ring-blue-500/20">
                        <Hammer className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-serif text-white tracking-tight">Panel de Control</h1>
                        <p className="text-gray-500 text-sm mt-1">Gestión y moderación técnica de la comunidad.</p>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <Card className="bg-secondary/10 border-white/5">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Eventos Pendientes</p>
                                    <p className="text-3xl font-serif text-white">{stats.pendingEvents}</p>
                                </div>
                                <div className="p-3 bg-gold/10 rounded-xl">
                                    <Calendar className="w-5 h-5 text-gold" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-secondary/10 border-white/5">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Reportes Activos</p>
                                    <p className="text-3xl font-serif text-white">{stats.unresolvedReports}</p>
                                </div>
                                <div className="p-3 bg-burgundy/10 rounded-xl">
                                    <AlertTriangle className="w-5 h-5 text-burgundy" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-secondary/10 border-white/5 cursor-pointer hover:border-gold/20 transition-all" onClick={() => router.push("/admin/verifications")}>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Verificaciones</p>
                                    <p className="text-3xl font-serif text-white">{stats.pendingVerifications}</p>
                                </div>
                                <div className="p-3 bg-gold/10 rounded-xl">
                                    <Shield className="w-5 h-5 text-gold" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-secondary/10 border-white/5">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Total Usuarios</p>
                                    <p className="text-3xl font-serif text-white">{stats.totalUsers}</p>
                                </div>
                                <div className="p-3 bg-blue-500/10 rounded-xl">
                                    <Users className="w-5 h-5 text-blue-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Admin Tabs */}
                <Tabs defaultValue="events" className="space-y-8">
                    <TabsList className="bg-secondary/20 border-white/5 p-1 h-auto flex-wrap gap-1 w-full sm:w-auto">
                        <TabsTrigger value="events" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white px-8 py-2">
                            Moderación Eventos
                        </TabsTrigger>
                        <TabsTrigger value="verifications" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal px-8 py-2">
                            Verificaciones
                        </TabsTrigger>
                        <TabsTrigger value="reports" className="data-[state=active]:bg-burgundy data-[state=active]:text-white px-8 py-2">
                            Reportes & Seguridad
                        </TabsTrigger>
                        <TabsTrigger value="users" className="data-[state=active]:bg-gray-700 data-[state=active]:text-white px-8 py-2">
                            Base de Usuarios
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="events" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-secondary/10 border border-white/5 rounded-3xl overflow-hidden">
                            <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-serif text-white">Cola de Revisión</h3>
                                    <p className="text-xs text-gray-500">Aprobar o rechazar nuevos eventos propuestos por la comunidad.</p>
                                </div>
                                <Badge variant="outline" className="border-blue-500/30 text-blue-400">
                                    {stats.pendingEvents} PENDIENTES
                                </Badge>
                            </div>
                            <EventModerationList />
                        </div>
                    </TabsContent>

                    <TabsContent value="verifications" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-secondary/10 border border-white/5 rounded-3xl overflow-hidden p-8 text-center">
                            <Shield className="w-16 h-16 text-gold mx-auto mb-4" />
                            <h3 className="text-xl font-serif text-white mb-2">Panel de Verificaciones</h3>
                            <p className="text-gray-500 text-sm mb-6">Gestiona las solicitudes de verificación profesional desde la página dedicada.</p>
                            <Button variant="default" className="bg-gold hover:bg-gold/90 text-charcoal font-bold" onClick={() => router.push("/admin/verifications")}>
                                Ir a Verificaciones
                            </Button>
                        </div>
                    </TabsContent>

                    <TabsContent value="reports" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <ReportModerationList />
                    </TabsContent>

                    <TabsContent value="users" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <UserManagementTable />
                    </TabsContent>
                </Tabs>

            </main>

            <Footer />
        </div>
    )
}
