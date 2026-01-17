"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Check, Gem, ShieldCheck, Sparkles, Zap, Users, BarChart3, Star, Globe, Heart, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useState } from "react"
import { useToast } from "@/components/ui/toast-provider"
import { useRouter } from "next/navigation"

const TANGO_PRO_PRICE_ID = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || "price_H5ggYJD9b9";

export default function PricingPage() {
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const router = useRouter();

    const handleSubscribe = async (priceId: string) => {
        try {
            setLoading(true);
            const response = await fetch("/api/stripe/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ priceId }),
            });

            if (response.status === 401) {
                showToast("error", "Debes iniciar sesión para suscribirte.");
                router.push("/login?callbackUrl=/pricing");
                return;
            }

            if (!response.ok) throw new Error("Error initiating checkout");

            const data = await response.json();
            window.location.href = data.url; // Redirect to Stripe
        } catch (error) {
            console.error(error);
            showToast("error", "No se pudo iniciar el proceso de pago.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-16">

                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <h1 className="text-5xl md:text-6xl font-serif text-white tracking-tight">
                        Elige cómo quieres vivir el tango
                    </h1>
                    <div className="space-y-3">
                        <p className="text-xl text-gray-400 font-light">
                            TangoAtlas es <span className="text-gold font-medium">gratuito para bailar</span>.
                        </p>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Los planes PRO existen para quienes viajan más, organizan más o necesitan más visibilidad.
                        </p>
                        <p className="text-sm text-gray-600 italic">
                            Nunca serás obligado a pagar para encontrar con quién bailar.
                        </p>
                    </div>
                </div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">

                    {/* Free Tier: Comunidad */}
                    <Card className="bg-secondary/10 border-white/5 flex flex-col hover:border-white/10 transition-all">
                        <CardHeader className="text-center pb-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                                <Heart className="w-6 h-6 text-gray-500" />
                            </div>
                            <CardTitle className="text-2xl font-serif text-white">Comunidad</CardTitle>
                            <CardDescription className="text-gray-500 text-xs uppercase tracking-widest font-bold">Plan Gratuito</CardDescription>
                            <div className="pt-4">
                                <span className="text-5xl font-serif text-white">$0</span>
                                <span className="text-gray-500 text-sm ml-2">/ siempre</span>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <p className="text-xs text-gray-600 text-center italic">
                                👉 Ideal para bailarines locales y uso casual
                            </p>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" />
                                    <span>Perfil de tango completo</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" />
                                    <span>Búsqueda básica de partners</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" />
                                    <span>Conexiones limitadas</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" />
                                    <span>Acceso a eventos públicos</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" />
                                    <span>Uso ilimitado en tu ciudad base</span>
                                </li>
                            </ul>
                            <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5" asChild>
                                <Link href="/register">Empezar Gratis</Link>
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Premium Tier: Tango Pro */}
                    <Card className="bg-gradient-to-br from-burgundy/10 to-gold/5 border-gold/20 flex flex-col transform md:scale-105 shadow-2xl shadow-gold/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4">
                            <Sparkles className="w-10 h-10 text-gold opacity-20" />
                        </div>
                        <div className="absolute top-4 left-4">
                            <span className="bg-gold text-charcoal text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                                Más Popular
                            </span>
                        </div>
                        <CardHeader className="text-center pb-4 pt-12">
                            <CardTitle className="text-2xl font-serif text-white">Tango Pro</CardTitle>
                            <CardDescription className="text-gold text-xs uppercase tracking-widest font-bold">Bailarines Viajeros</CardDescription>
                            <p className="text-sm text-gray-400 italic mt-2">Más libertad, más alcance, más tango</p>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <div className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-2">
                                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Precios por región</p>
                                <div className="space-y-1 text-sm">
                                    <div className="flex justify-between text-gray-400">
                                        <span>🇺🇸 USA / Canadá</span>
                                        <span className="text-white font-bold">$14.99/mes</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>🇪🇺 Europa</span>
                                        <span className="text-white font-bold">€11.99/mes</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>🇦🇷 AR/UY/CL</span>
                                        <span className="text-white font-bold">$5.99/mes</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>🇧🇷 BR/CO/MX</span>
                                        <span className="text-white font-bold">$4.99/mes</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>🌍 Resto del mundo</span>
                                        <span className="text-white font-bold">$6.99/mes</span>
                                    </div>
                                </div>
                                <p className="text-xs text-gold text-center pt-2">💡 Ahorra hasta 20% con plan anual</p>
                            </div>

                            <p className="text-xs text-gray-500 font-medium">Incluye todo lo gratuito, más:</p>
                            <ul className="space-y-3 text-sm text-gray-300">
                                <li className="flex items-start gap-3">
                                    <Globe className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span className="font-medium">Viajes ilimitados (Trip Plans)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Zap className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span>Filtros avanzados (fechas, estilos, viajes)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Star className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span>Mayor visibilidad en búsquedas</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Sparkles className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span>Ver quién te guardó como favorito</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Users className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span>Prioridad en solicitudes de conexión</span>
                                </li>
                            </ul>
                            <Button
                                onClick={() => handleSubscribe(TANGO_PRO_PRICE_ID)}
                                disabled={loading}
                                variant="gold"
                                className="w-full font-bold shadow-xl shadow-gold/10 py-6"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                                Suscribirme a Tango Pro
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Organizer Tier */}
                    <Card className="bg-secondary/10 border-gold/10 flex flex-col hover:border-gold/20 transition-all">
                        <CardHeader className="text-center pb-4">
                            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                <ShieldCheck className="w-6 h-6 text-gold" />
                            </div>
                            <CardTitle className="text-2xl font-serif text-white">Organizador Pro</CardTitle>
                            <CardDescription className="text-gold text-xs uppercase tracking-widest font-bold">Milongas & Festivales</CardDescription>
                            <div className="pt-4">
                                <span className="text-5xl font-serif text-white">$19.99</span>
                                <span className="text-gray-500 text-sm ml-2">/ mes</span>
                            </div>
                            <p className="text-xs text-gray-600 mt-2">$199/año (ahorra $40)</p>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <p className="text-xs text-gray-600 text-center italic">
                                Pensado para organizadores, escuelas y productores culturales
                            </p>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-300 font-medium">Publicación ilimitada de eventos</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Sparkles className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-300">Eventos destacados por ciudad</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <BarChart3 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span>Estadísticas básicas</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <ShieldCheck className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                    <span>Perfil verificado</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Gem className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-500">Incluye Tango Pro (Dancer)</span>
                                </li>
                            </ul>
                            <Button variant="outline" className="w-full border-gold/20 text-gold hover:bg-gold/5">
                                Contactar Soporte
                            </Button>
                        </CardContent>
                    </Card>

                </div>

                {/* Cultural Note */}
                <div className="max-w-2xl mx-auto bg-white/5 border border-white/5 rounded-2xl p-8 text-center space-y-3">
                    <p className="text-sm text-gray-400 italic">
                        &quot;TangoAtlas no vende encuentros románticos.<br />
                        Vendemos organización, visibilidad y comunidad.&quot;
                    </p>
                    <p className="text-xs text-gray-600">
                        Preservamos los valores del tango social: respeto, conexión y cultura.
                    </p>
                </div>

                {/* FAQ / Trust Section */}
                <div className="mt-16 text-center space-y-4">
                    <p className="text-gray-600 text-sm">
                        ¿Preguntas sobre planes? Escríbenos a <span className="text-gold">premium@tangoatlas.com</span>
                    </p>
                    <div className="flex items-center justify-center gap-6 text-xs text-gray-700">
                        <Link href="/legal/terms" className="hover:text-gold transition-colors">Términos de Servicio</Link>
                        <span>•</span>
                        <Link href="/legal/privacy" className="hover:text-gold transition-colors">Privacidad</Link>
                        <span>•</span>
                        <Link href="/legal/conduct" className="hover:text-gold transition-colors">Código de Conducta</Link>
                    </div>
                </div>

            </main>

            <Footer />
        </div>
    )
}
