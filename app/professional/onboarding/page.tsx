"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
    ChevronLeft,
    Loader2,
    Sparkles,
    CheckCircle2,
    Briefcase,
    ShieldCheck,
    Globe,
    ArrowRight
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

const ROLES = [
    { id: "TEACHER", name: "Maestro / Instructor", icon: Briefcase },
    { id: "DJ", name: "Musicalizador / DJ", icon: Briefcase },
    { id: "PHOTOGRAPHER", name: "Fotografía / Video", icon: Briefcase },
    { id: "GUIDE", name: "Guía de Tango", icon: Briefcase },
    { id: "TAXI_DANCER", name: "Taxi Dancer", icon: Briefcase },
]

export default function ProfessionalOnboardingPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const [formData, setFormData] = useState({
        professionalRoles: [] as string[],
        professionalBio: "",
        verificationDocument: "",
    })

    const toggleRole = (roleId: string) => {
        setFormData(prev => ({
            ...prev,
            professionalRoles: prev.professionalRoles.includes(roleId)
                ? prev.professionalRoles.filter(id => id !== roleId)
                : [...prev.professionalRoles, roleId]
        }))
    }

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch("/api/professional/onboarding", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                setSuccess(true)
                setTimeout(() => router.push("/marketplace"), 3000)
            } else {
                const error = await res.json()
                alert(error.error || "Algo salió mal")
            }
        } catch (error) {
            console.error("Onboarding error:", error)
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <div className="min-h-screen bg-charcoal flex items-center justify-center">
                <div className="text-center space-y-6 max-w-md px-4">
                    <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                        <CheckCircle2 className="w-10 h-10 text-gold" />
                    </div>
                    <h1 className="text-3xl font-serif text-white tracking-tight">¡Solicitud Enviada!</h1>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Tu solicitud de revisión profesional ha sido recibida. El equipo de TangoAtlas verificará tu información pronto.
                        Mientras tanto, puedes seguir explorando el Marketplace.
                    </p>
                    <div className="pt-4">
                        <Loader2 className="w-5 h-5 text-gold animate-spin mx-auto mb-2" />
                        <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Redirigiendo...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto space-y-10">

                    {/* Progress Bar */}
                    <div className="flex gap-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={cn(
                                "h-1 flex-1 rounded-full transition-all duration-500",
                                i <= step ? "bg-gold" : "bg-white/5"
                            )} />
                        ))}
                    </div>

                    <div className="bg-secondary/10 border border-white/5 rounded-[40px] p-8 md:p-12 shadow-2xl">

                        {step === 1 && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                                <div className="space-y-2">
                                    <h1 className="text-3xl font-serif text-white">¿Cuál es tu rol profesional?</h1>
                                    <p className="text-gray-500 text-sm">Selecciona las categorías en las que ofreces servicios.</p>
                                </div>
                                <div className="grid grid-cols-1 gap-3">
                                    {ROLES.map(role => (
                                        <button
                                            key={role.id}
                                            onClick={() => toggleRole(role.id)}
                                            className={cn(
                                                "flex items-center justify-between p-5 rounded-2xl border transition-all text-left group",
                                                formData.professionalRoles.includes(role.id)
                                                    ? "bg-gold/10 border-gold text-white"
                                                    : "bg-charcoal border-white/5 text-gray-400 hover:border-white/10 hover:bg-secondary/5"
                                            )}
                                        >
                                            <div className="flex items-center gap-4">
                                                <role.icon className={cn("w-5 h-5", formData.professionalRoles.includes(role.id) ? "text-gold" : "text-gray-600")} />
                                                <span className="font-bold text-sm tracking-tight">{role.name}</span>
                                            </div>
                                            {formData.professionalRoles.includes(role.id) && <CheckCircle2 className="w-5 h-5 text-gold" />}
                                        </button>
                                    ))}
                                </div>
                                <Button
                                    className="w-full h-14 bg-gold text-charcoal font-black uppercase tracking-widest rounded-2xl mt-8 disabled:opacity-50"
                                    disabled={formData.professionalRoles.length === 0}
                                    onClick={() => setStep(2)}
                                >
                                    Siguiente <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                                <div className="space-y-2">
                                    <h1 className="text-3xl font-serif text-white">Tu Perfil Profesional</h1>
                                    <p className="text-gray-500 text-sm">Cuéntanos sobre tu trayectoria y por qué deberían reservarte.</p>
                                </div>
                                <div className="space-y-4">
                                    <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Biografía Profesional</Label>
                                    <Textarea
                                        className="bg-charcoal border-white/5 rounded-2xl min-h-[200px] text-white p-6 focus:border-gold outline-none transition-all"
                                        placeholder="Ej: Con más de 10 años impartiendo clases en Buenos Aires, me especializo en abrazo cerrado y musicalidad de los años 40..."
                                        value={formData.professionalBio}
                                        onChange={(e) => setFormData(prev => ({ ...prev, professionalBio: e.target.value }))}
                                    />
                                    <p className="text-[10px] text-gray-600 flex items-center gap-2">
                                        <ShieldCheck className="w-3 h-3" />
                                        Mínimo 20 caracteres. Sé lo más detallado posible.
                                    </p>
                                </div>
                                <div className="flex gap-4">
                                    <Button variant="ghost" className="h-14 flex-1 text-gray-500 font-bold" onClick={() => setStep(1)}>Atrás</Button>
                                    <Button
                                        className="h-14 flex-[2] bg-gold text-charcoal font-black uppercase tracking-widest rounded-2xl disabled:opacity-50"
                                        disabled={formData.professionalBio.length < 20}
                                        onClick={() => setStep(3)}
                                    >
                                        Siguiente <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                                <div className="space-y-2">
                                    <h1 className="text-3xl font-serif text-white">Verificación</h1>
                                    <p className="text-gray-500 text-sm">Necesitamos validar tu identidad profesional para la seguridad de la comunidad.</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Link de Portfolio / Web / Red Social</Label>
                                        <div className="relative">
                                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                                            <Input
                                                className="bg-charcoal border-white/5 rounded-xl h-14 pl-12 text-white focus:border-gold outline-none"
                                                placeholder="https://instagram.com/tuperfil"
                                                value={formData.verificationDocument}
                                                onChange={(e) => setFormData(prev => ({ ...prev, verificationDocument: e.target.value }))}
                                            />
                                        </div>
                                    </div>
                                    <div className="bg-gold/5 border border-gold/10 p-6 rounded-2xl flex gap-4">
                                        <Sparkles className="w-6 h-6 text-gold flex-shrink-0" />
                                        <p className="text-xs text-gold/80 leading-relaxed">
                                            Una vez verificado, obtendrás el badge oficial de <strong>"Tango Professional"</strong> y tus servicios aparecerán con prioridad en el Marketplace.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <Button variant="ghost" className="h-14 flex-1 text-gray-500 font-bold" onClick={() => setStep(2)}>Atrás</Button>
                                    <Button
                                        className="h-14 flex-[2] bg-gold text-charcoal font-black uppercase tracking-widest rounded-2xl disabled:opacity-50 shadow-[0_0_40px_rgba(197,160,89,0.3)]"
                                        disabled={!formData.verificationDocument}
                                        onClick={handleSubmit}
                                    >
                                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Enviar Solicitud"}
                                    </Button>
                                </div>
                            </div>
                        )}

                    </div>

                    <p className="text-center text-[10px] text-gray-700 uppercase font-black tracking-widest px-12 leading-relaxed">
                        TangoAtlas revisa manualmente cada perfil profesional para mantener el estándar de calidad y seguridad.
                    </p>

                </div>
            </main>

            <Footer />
        </div>
    )
}
