"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import { Cookie } from "lucide-react"

export default function CookiesPage() {
    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
                <div className="space-y-8">
                    {/* Header */}
                    <div className="text-center space-y-4 pb-8 border-b border-white/10">
                        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                            <Cookie className="w-8 h-8 text-gold" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif text-white">
                            Política de Cookies
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Última actualización: Enero 2026
                        </p>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Esta política explica qué son las cookies, cómo las usamos y cómo puedes controlarlas.
                        </p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-gold max-w-none space-y-8">

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">¿Qué son las Cookies?</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web.
                                Nos ayudan a recordar tus preferencias, mejorar tu experiencia y entender cómo usas Tango Buddy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Tipos de Cookies que Usamos</h2>

                            <div className="space-y-6">
                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
                                    <h3 className="text-emerald-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                                        Cookies Esenciales (Obligatorias)
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-3">
                                        Estas cookies son necesarias para que la plataforma funcione. No puedes desactivarlas.
                                    </p>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li><strong className="text-white">Autenticación:</strong> Mantener tu sesión activa</li>
                                        <li><strong className="text-white">Seguridad:</strong> Protección contra CSRF y ataques</li>
                                        <li><strong className="text-white">Preferencias:</strong> Idioma, configuración de UI</li>
                                    </ul>
                                    <p className="text-emerald-400 text-xs mt-3">
                                        Base legal: Interés legítimo (necesarias para el servicio)
                                    </p>
                                </div>

                                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6">
                                    <h3 className="text-blue-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                                        Cookies Funcionales (Opcionales)
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-3">
                                        Mejoran tu experiencia recordando tus elecciones.
                                    </p>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li><strong className="text-white">Recordar filtros:</strong> Preferencias de búsqueda</li>
                                        <li><strong className="text-white">Modo oscuro:</strong> Configuración de tema</li>
                                        <li><strong className="text-white">Notificaciones:</strong> Preferencias de alertas</li>
                                    </ul>
                                    <p className="text-blue-400 text-xs mt-3">
                                        Base legal: Consentimiento
                                    </p>
                                </div>

                                <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6">
                                    <h3 className="text-purple-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                                        Cookies de Análisis (Opcionales)
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-3">
                                        Nos ayudan a entender cómo usas Tango Buddy para mejorar el producto.
                                    </p>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li><strong className="text-white">Google Analytics:</strong> Análisis de tráfico (anonimizado)</li>
                                        <li><strong className="text-white">Métricas de uso:</strong> Páginas visitadas, tiempo en sitio</li>
                                        <li><strong className="text-white">Optimización:</strong> A/B testing de features</li>
                                    </ul>
                                    <p className="text-purple-400 text-xs mt-3">
                                        Base legal: Consentimiento
                                    </p>
                                </div>

                                <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-6">
                                    <h3 className="text-rose-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                                        Cookies de Marketing (NO USAMOS)
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        <strong>Tango Buddy NO usa cookies de marketing o publicidad de terceros.</strong>
                                        No rastreamos tu actividad fuera de nuestra plataforma ni compartimos datos con anunciantes.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Cookies Específicas que Usamos</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="text-left py-3 px-4 text-gold">Nombre</th>
                                            <th className="text-left py-3 px-4 text-gold">Propósito</th>
                                            <th className="text-left py-3 px-4 text-gold">Tipo</th>
                                            <th className="text-left py-3 px-4 text-gold">Duración</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-400">
                                        <tr className="border-b border-white/5">
                                            <td className="py-3 px-4 font-mono text-xs">next-auth.session-token</td>
                                            <td className="py-3 px-4">Autenticación</td>
                                            <td className="py-3 px-4">Esencial</td>
                                            <td className="py-3 px-4">30 días</td>
                                        </tr>
                                        <tr className="border-b border-white/5">
                                            <td className="py-3 px-4 font-mono text-xs">next-auth.csrf-token</td>
                                            <td className="py-3 px-4">Seguridad CSRF</td>
                                            <td className="py-3 px-4">Esencial</td>
                                            <td className="py-3 px-4">Sesión</td>
                                        </tr>
                                        <tr className="border-b border-white/5">
                                            <td className="py-3 px-4 font-mono text-xs">tangobuddy-preferences</td>
                                            <td className="py-3 px-4">Preferencias UI</td>
                                            <td className="py-3 px-4">Funcional</td>
                                            <td className="py-3 px-4">1 año</td>
                                        </tr>
                                        <tr className="border-b border-white/5">
                                            <td className="py-3 px-4 font-mono text-xs">cookie-consent</td>
                                            <td className="py-3 px-4">Guardar elección de cookies</td>
                                            <td className="py-3 px-4">Esencial</td>
                                            <td className="py-3 px-4">1 año</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 font-mono text-xs">_ga, _gid</td>
                                            <td className="py-3 px-4">Google Analytics</td>
                                            <td className="py-3 px-4">Análisis</td>
                                            <td className="py-3 px-4">2 años / 24 horas</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Cómo Gestionar Cookies</h2>

                            <h3 className="text-xl text-gold mb-3">Desde Tango Buddy</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Puedes gestionar tus preferencias de cookies en cualquier momento:
                            </p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Al entrar al sitio, verás un banner de consentimiento de cookies</li>
                                <li>Puedes aceptar todas, rechazar opcionales o personalizar</li>
                                <li>Cambia tus preferencias en cualquier momento desde el footer</li>
                            </ul>

                            <h3 className="text-xl text-gold mb-3 mt-6">Desde tu Navegador</h3>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                También puedes controlar cookies desde la configuración de tu navegador:
                            </p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li><strong className="text-white">Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
                                <li><strong className="text-white">Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</li>
                                <li><strong className="text-white">Safari:</strong> Preferencias → Privacidad → Cookies</li>
                                <li><strong className="text-white">Edge:</strong> Configuración → Privacidad → Cookies</li>
                            </ul>

                            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mt-4">
                                <p className="text-amber-400 text-sm">
                                    <strong>⚠️ Nota:</strong> Si bloqueas todas las cookies, algunas funciones de Tango Buddy
                                    pueden no funcionar correctamente (ej: no podrás mantener tu sesión iniciada).
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Do Not Track (DNT)</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Respetamos la señal &quot;Do Not Track&quot; de tu navegador. Si tienes DNT activado,
                                no usaremos cookies de análisis ni tracking de terceros.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Actualizaciones</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Podemos actualizar esta política ocasionalmente para reflejar cambios en nuestro uso de cookies.
                                La fecha de &quot;Última actualización&quot; al inicio indica cuándo fue modificada por última vez.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Contacto</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Si tienes preguntas sobre nuestro uso de cookies:
                            </p>
                            <p className="text-gold">
                                Email: <a href="mailto:support@tangobuddy.com" className="hover:underline">support@tangobuddy.com</a>
                            </p>
                        </section>

                    </div>

                    {/* Footer Links */}
                    <div className="pt-8 border-t border-white/10">
                        <div className="flex flex-wrap gap-4 justify-center text-sm">
                            <Link href="/legal/terms" className="text-gray-500 hover:text-gold transition-colors">
                                Términos de Servicio
                            </Link>
                            <span className="text-gray-700">•</span>
                            <Link href="/legal/privacy" className="text-gray-500 hover:text-gold transition-colors">
                                Política de Privacidad
                            </Link>
                            <span className="text-gray-700">•</span>
                            <Link href="/legal/conduct" className="text-gray-500 hover:text-gold transition-colors">
                                Código de Conducta
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
