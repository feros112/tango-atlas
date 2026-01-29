"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
                <div className="space-y-8">
                    {/* Header */}
                    <div className="text-center space-y-4 pb-8 border-b border-white/10">
                        <h1 className="text-4xl md:text-5xl font-serif text-white">
                            Términos de Servicio
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Última actualización: Enero 2026
                        </p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-gold max-w-none space-y-8">

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">1. Aceptación de los Términos</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Al acceder y utilizar Tango Buddy (&quot;la Plataforma&quot;), aceptas estar legalmente vinculado por estos Términos de Servicio.
                                Si no estás de acuerdo con alguna parte de estos términos, no debes usar la Plataforma.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">2. Descripción del Servicio</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Tango Buddy es una plataforma digital diseñada exclusivamente para conectar bailarines de tango,
                                facilitar el descubrimiento de eventos de tango y proporcionar un marketplace para servicios profesionales
                                relacionados con el tango.
                            </p>
                            <div className="bg-burgundy/10 border border-burgundy/20 rounded-xl p-6">
                                <p className="text-gold font-bold mb-2">⚠️ Declaración Importante</p>
                                <p className="text-gray-300 text-sm">
                                    <strong>Tango Buddy NO es una aplicación de citas, ligue o relaciones románticas.</strong>
                                    Cualquier uso con fines ajenos al baile de tango puede resultar en la suspensión o eliminación de tu cuenta.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">3. Elegibilidad</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Debes tener al menos 18 años de edad para usar Tango Buddy. Al registrarte, declaras y garantizas
                                que tienes la edad legal requerida y la capacidad legal para aceptar estos términos.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">4. Registro y Cuenta</h2>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Debes proporcionar información precisa y completa al registrarte</li>
                                <li>Eres responsable de mantener la confidencialidad de tu contraseña</li>
                                <li>Eres responsable de todas las actividades que ocurran bajo tu cuenta</li>
                                <li>Debes notificarnos inmediatamente de cualquier uso no autorizado de tu cuenta</li>
                                <li>No puedes transferir tu cuenta a otra persona</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">5. Uso Aceptable</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">Al usar Tango Buddy, aceptas NO:</p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Usar la Plataforma para fines románticos, sexuales o de citas</li>
                                <li>Acosar, intimidar o amenazar a otros usuarios</li>
                                <li>Publicar contenido ofensivo, difamatorio o ilegal</li>
                                <li>Hacerte pasar por otra persona o entidad</li>
                                <li>Usar bots, scrapers o herramientas automatizadas sin autorización</li>
                                <li>Intentar acceder a áreas restringidas de la Plataforma</li>
                                <li>Interferir con el funcionamiento normal de la Plataforma</li>
                                <li>Vender o revender acceso a la Plataforma</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">6. Contenido del Usuario</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Al publicar contenido en Tango Buddy (perfiles, mensajes, eventos, servicios), otorgas a Tango Buddy
                                una licencia mundial, no exclusiva, libre de regalías para usar, reproducir, modificar y distribuir
                                dicho contenido con el propósito de operar y mejorar la Plataforma.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                Conservas todos los derechos sobre tu contenido y puedes eliminarlo en cualquier momento.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">7. Propiedad Intelectual</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Todos los derechos de propiedad intelectual en la Plataforma, incluyendo pero no limitado a
                                diseño, código, marcas y contenido, son propiedad de Tango Buddy o sus licenciantes.
                                No puedes copiar, modificar o distribuir ninguna parte de la Plataforma sin autorización expresa.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">8. Suscripciones y Pagos</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Las suscripciones PRO y ORGANIZER se renuevan automáticamente hasta que sean canceladas.
                                Puedes cancelar en cualquier momento desde tu configuración de cuenta.
                            </p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Los precios están sujetos a cambios con 30 días de aviso</li>
                                <li>No ofrecemos reembolsos por períodos parciales</li>
                                <li>Los pagos se procesan a través de Stripe</li>
                                <li>Las comisiones del marketplace son del 10% por transacción</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">9. Moderación y Suspensión</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Tango Buddy se reserva el derecho de moderar contenido, suspender o eliminar cuentas que violen
                                estos términos o nuestro Código de Conducta. Las decisiones de moderación son finales.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                Consulta nuestra <Link href="/legal/conduct" className="text-gold hover:underline">Política de Moderación</Link> para más detalles.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">10. Limitación de Responsabilidad</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Tango Buddy se proporciona &quot;tal cual&quot; sin garantías de ningún tipo. No somos responsables de:
                            </p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Interacciones entre usuarios fuera de la Plataforma</li>
                                <li>Exactitud de información de eventos o servicios publicados por terceros</li>
                                <li>Pérdida de datos o interrupciones del servicio</li>
                                <li>Daños indirectos, incidentales o consecuentes</li>
                            </ul>
                            <p className="text-gray-400 leading-relaxed mt-4">
                                Nuestra responsabilidad máxima se limita al monto pagado por tu suscripción en los últimos 12 meses.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">11. Indemnización</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Aceptas indemnizar y eximir de responsabilidad a Tango Buddy de cualquier reclamo, pérdida o daño
                                que surja de tu uso de la Plataforma o violación de estos términos.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">12. Terminación</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Puedes eliminar tu cuenta en cualquier momento desde la configuración. Al hacerlo:
                            </p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Tus datos personales se eliminarán en 30 días</li>
                                <li>Tus mensajes se anonimizarán</li>
                                <li>Tus eventos creados permanecerán (sin tu nombre)</li>
                                <li>Las suscripciones activas se cancelarán (sin reembolso)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">13. Modificaciones</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Podemos modificar estos términos en cualquier momento. Te notificaremos de cambios significativos
                                por email o mediante un aviso en la Plataforma. El uso continuado después de los cambios constituye
                                tu aceptación de los nuevos términos.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">14. Ley Aplicable</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Estos términos se rigen por las leyes de [Jurisdicción]. Cualquier disputa se resolverá en los
                                tribunales de [Jurisdicción], excepto donde la ley local requiera otra jurisdicción.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">15. Contacto</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Para preguntas sobre estos términos, contáctanos en:
                            </p>
                            <p className="text-gold mt-2">
                                Email: <a href="mailto:hola@tangobuddy.com" className="hover:underline">hola@tangobuddy.com</a>
                            </p>
                        </section>

                    </div>

                    {/* Footer Links */}
                    <div className="pt-8 border-t border-white/10">
                        <div className="flex flex-wrap gap-4 justify-center text-sm">
                            <Link href="/legal/privacy" className="text-gray-500 hover:text-gold transition-colors">
                                Política de Privacidad
                            </Link>
                            <span className="text-gray-700">•</span>
                            <Link href="/legal/conduct" className="text-gray-500 hover:text-gold transition-colors">
                                Código de Conducta
                            </Link>
                            <span className="text-gray-700">•</span>
                            <Link href="/legal/cookies" className="text-gray-500 hover:text-gold transition-colors">
                                Política de Cookies
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
