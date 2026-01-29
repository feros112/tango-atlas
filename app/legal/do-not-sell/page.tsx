import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import { Shield, CheckCircle2 } from "lucide-react"

export const metadata = {
    title: "Do Not Sell My Personal Information | Tango Buddy",
    description: "Your California privacy rights and how Tango Buddy handles your personal information under CCPA.",
}

export default function DoNotSellPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 pt-24 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/30 mb-6">
                        <Shield className="w-8 h-8 text-gold" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
                        Do Not Sell My Personal Information
                    </h1>
                    <p className="text-xl text-gray-400">
                        Your California Privacy Rights (CCPA)
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                        Última actualización: Enero 2026
                    </p>
                </div>

                {/* Main Content */}
                <div className="prose prose-invert prose-gold max-w-none">
                    {/* Important Notice */}
                    <div className="bg-gold/10 border border-gold/30 rounded-xl p-6 mb-8">
                        <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                            <div>
                                <h2 className="text-xl font-serif text-gold mt-0 mb-2">
                                    Buenas Noticias: No Vendemos Tu Información
                                </h2>
                                <p className="text-gray-300 mb-0">
                                    Tango Buddy <strong>NO vende</strong> tu información personal a terceros.
                                    Nunca lo hemos hecho y nunca lo haremos. Tu privacidad es fundamental para nuestra misión.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* What This Means */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">¿Qué Significa Esto?</h2>
                        <p className="text-gray-300">
                            Bajo la Ley de Privacidad del Consumidor de California (CCPA), tienes el derecho de
                            optar por no participar en la &quot;venta&quot; de tu información personal. Sin embargo,
                            <strong className="text-gold"> Tango Buddy no participa en ninguna actividad que constituya una &quot;venta&quot;
                                bajo la CCPA</strong>.
                        </p>
                    </section>

                    {/* What We Do */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">Lo Que SÍ Hacemos</h2>
                        <div className="space-y-4">
                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-lg font-medium text-white mb-2">✅ Protegemos Tu Información</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    Usamos medidas de seguridad robustas para proteger tus datos personales.
                                </p>
                            </div>

                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-lg font-medium text-white mb-2">✅ Compartimos Solo Lo Necesario</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    Compartimos información solo con proveedores de servicios esenciales
                                    (hosting, email, analytics) bajo estrictos acuerdos de confidencialidad.
                                </p>
                            </div>

                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-lg font-medium text-white mb-2">✅ Te Damos Control</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    Puedes acceder, descargar y eliminar tu información en cualquier momento
                                    desde tu <Link href="/me/settings" className="text-gold hover:underline">página de configuración</Link>.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* What We Don't Do */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">Lo Que NO Hacemos</h2>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <span className="text-rose-500 text-xl">❌</span>
                                <p className="text-gray-300 mb-0">
                                    <strong>NO vendemos</strong> tu información a brokers de datos
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-rose-500 text-xl">❌</span>
                                <p className="text-gray-300 mb-0">
                                    <strong>NO vendemos</strong> tu información a anunciantes
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-rose-500 text-xl">❌</span>
                                <p className="text-gray-300 mb-0">
                                    <strong>NO vendemos</strong> tu información a terceros para marketing
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-rose-500 text-xl">❌</span>
                                <p className="text-gray-300 mb-0">
                                    <strong>NO rastreamos</strong> tu actividad fuera de Tango Buddy para publicidad
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Your CCPA Rights */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">Tus Derechos Bajo CCPA</h2>
                        <p className="text-gray-300 mb-4">
                            Como residente de California, tienes los siguientes derechos:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-base font-medium text-gold mb-2">Derecho a Saber</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    Qué información personal recopilamos y cómo la usamos
                                </p>
                            </div>

                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-base font-medium text-gold mb-2">Derecho a Eliminar</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    Solicitar la eliminación de tu información personal
                                </p>
                            </div>

                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-base font-medium text-gold mb-2">Derecho a Optar por No Vender</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    Aunque no vendemos datos, tienes este derecho garantizado
                                </p>
                            </div>

                            <div className="bg-secondary/30 border border-white/10 rounded-lg p-4">
                                <h3 className="text-base font-medium text-gold mb-2">No Discriminación</h3>
                                <p className="text-gray-400 text-sm mb-0">
                                    No te discriminaremos por ejercer tus derechos de privacidad
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* How to Exercise Your Rights */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">Cómo Ejercer Tus Derechos</h2>
                        <div className="bg-secondary/30 border border-white/10 rounded-lg p-6">
                            <h3 className="text-lg font-medium text-white mb-3">Opciones Disponibles:</h3>
                            <ul className="space-y-3 mb-0">
                                <li className="text-gray-300">
                                    <strong className="text-gold">Configuración de Cuenta:</strong>{" "}
                                    <Link href="/me/settings" className="text-gold hover:underline">
                                        Accede a tu configuración
                                    </Link>{" "}
                                    para exportar o eliminar tus datos
                                </li>
                                <li className="text-gray-300">
                                    <strong className="text-gold">Email:</strong>{" "}
                                    <a href="mailto:privacy@tangobuddy.com" className="text-gold hover:underline">
                                        privacy@tangobuddy.com
                                    </a>
                                </li>
                                <li className="text-gray-300">
                                    <strong className="text-gold">Correo Postal:</strong> Tango Buddy Privacy Team,
                                    [Dirección a definir]
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Data We Collect */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">Información Que Recopilamos</h2>
                        <p className="text-gray-300 mb-4">
                            Para transparencia total, aquí está la información que recopilamos:
                        </p>
                        <ul className="space-y-2 text-gray-300">
                            <li>• <strong>Información de Cuenta:</strong> Nombre, email, contraseña (encriptada)</li>
                            <li>• <strong>Perfil de Tango:</strong> Rol, nivel, estilos, ciudad, disponibilidad</li>
                            <li>• <strong>Uso de la Plataforma:</strong> Conexiones, mensajes, eventos, reservas</li>
                            <li>• <strong>Información Técnica:</strong> Dirección IP, tipo de navegador, dispositivo</li>
                        </ul>
                        <p className="text-gray-400 text-sm mt-4">
                            Para más detalles, consulta nuestra{" "}
                            <Link href="/legal/privacy" className="text-gold hover:underline">
                                Política de Privacidad
                            </Link>
                            .
                        </p>
                    </section>

                    {/* Contact */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-serif text-white mb-4">¿Preguntas?</h2>
                        <p className="text-gray-300">
                            Si tienes preguntas sobre tus derechos de privacidad bajo CCPA o sobre nuestras
                            prácticas de datos, contáctanos:
                        </p>
                        <div className="bg-secondary/30 border border-white/10 rounded-lg p-4 mt-4">
                            <p className="text-gray-300 mb-2">
                                <strong className="text-white">Email de Privacidad:</strong>{" "}
                                <a href="mailto:privacy@tangobuddy.com" className="text-gold hover:underline">
                                    privacy@tangobuddy.com
                                </a>
                            </p>
                            <p className="text-gray-300 mb-0">
                                <strong className="text-white">Tiempo de Respuesta:</strong> 45 días o menos
                            </p>
                        </div>
                    </section>

                    {/* Related Pages */}
                    <section className="border-t border-white/10 pt-8">
                        <h3 className="text-lg font-medium text-white mb-4">Páginas Relacionadas</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <Link
                                href="/legal/privacy"
                                className="block bg-secondary/30 border border-white/10 rounded-lg p-4 hover:border-gold/30 transition-colors no-underline"
                            >
                                <h4 className="text-gold font-medium mb-1">Política de Privacidad</h4>
                                <p className="text-gray-400 text-sm mb-0">
                                    Detalles completos sobre cómo manejamos tus datos
                                </p>
                            </Link>

                            <Link
                                href="/legal/cookies"
                                className="block bg-secondary/30 border border-white/10 rounded-lg p-4 hover:border-gold/30 transition-colors no-underline"
                            >
                                <h4 className="text-gold font-medium mb-1">Política de Cookies</h4>
                                <p className="text-gray-400 text-sm mb-0">
                                    Cómo usamos cookies y tecnologías similares
                                </p>
                            </Link>

                            <Link
                                href="/me/settings"
                                className="block bg-secondary/30 border border-white/10 rounded-lg p-4 hover:border-gold/30 transition-colors no-underline"
                            >
                                <h4 className="text-gold font-medium mb-1">Configuración de Privacidad</h4>
                                <p className="text-gray-400 text-sm mb-0">
                                    Gestiona tus preferencias y datos personales
                                </p>
                            </Link>

                            <Link
                                href="/legal/terms"
                                className="block bg-secondary/30 border border-white/10 rounded-lg p-4 hover:border-gold/30 transition-colors no-underline"
                            >
                                <h4 className="text-gold font-medium mb-1">Términos de Servicio</h4>
                                <p className="text-gray-400 text-sm mb-0">
                                    Términos y condiciones de uso de Tango Buddy
                                </p>
                            </Link>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    )
}
