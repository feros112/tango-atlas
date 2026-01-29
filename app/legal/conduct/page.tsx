"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import { Shield, Heart, Users, AlertTriangle } from "lucide-react"

export default function ConductPage() {
    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
                <div className="space-y-8">
                    {/* Header */}
                    <div className="text-center space-y-4 pb-8 border-b border-white/10">
                        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-8 h-8 text-gold" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif text-white">
                            Código de Conducta
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Última actualización: Enero 2026
                        </p>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Tango Buddy es una comunidad basada en el respeto, la cultura y la conexión a través del baile.
                            Este código establece las expectativas para todos los miembros.
                        </p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-gold max-w-none space-y-8">

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4 flex items-center gap-3">
                                <Heart className="w-6 h-6 text-gold" />
                                Nuestros Valores
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Respeto</h3>
                                    <p className="text-gray-400 text-sm">
                                        Respetamos a todas las personas sin importar rol, nivel, edad, género u origen.
                                    </p>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Cultura</h3>
                                    <p className="text-gray-400 text-sm">
                                        Preservamos y honramos las tradiciones y códigos del tango social.
                                    </p>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Consentimiento</h3>
                                    <p className="text-gray-400 text-sm">
                                        Aceptamos un &quot;no&quot; sin insistencia y respetamos los límites de cada persona.
                                    </p>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Comunidad</h3>
                                    <p className="text-gray-400 text-sm">
                                        Construimos una red global basada en conexiones auténticas y apoyo mutuo.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Comportamiento Esperado</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">Al usar Tango Buddy, te comprometes a:</p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>Comunicarte de forma educada, clara y respetuosa</li>
                                <li>Ser honesto en tu perfil y representación personal</li>
                                <li>Respetar las preferencias de baile de cada persona</li>
                                <li>Aceptar rechazos con gracia y sin insistencia</li>
                                <li>Usar la plataforma exclusivamente para propósitos relacionados con el tango</li>
                                <li>Respetar los códigos culturales del tango social</li>
                                <li>Reportar conductas inapropiadas cuando las observes</li>
                                <li>Contribuir positivamente a la comunidad</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4 flex items-center gap-3">
                                <AlertTriangle className="w-6 h-6 text-burgundy" />
                                Conductas Prohibidas
                            </h2>

                            <div className="space-y-6">
                                <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-6">
                                    <h3 className="text-rose-400 font-bold mb-3">❌ Acoso y Hostigamiento</h3>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li>Mensajes no deseados repetidos después de un rechazo</li>
                                        <li>Comentarios ofensivos sobre apariencia, nivel o estilo de baile</li>
                                        <li>Amenazas, intimidación o lenguaje agresivo</li>
                                        <li>Stalking o seguimiento no deseado (online u offline)</li>
                                    </ul>
                                </div>

                                <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-6">
                                    <h3 className="text-rose-400 font-bold mb-3">❌ Uso Inapropiado de la Plataforma</h3>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li>Usar Tango Buddy para citas, ligue o encuentros románticos</li>
                                        <li>Insinuaciones sexuales o propuestas inapropiadas</li>
                                        <li>Solicitar información personal sensible (dirección, teléfono) de forma agresiva</li>
                                        <li>Compartir contenido sexual o explícito</li>
                                    </ul>
                                </div>

                                <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-6">
                                    <h3 className="text-rose-400 font-bold mb-3">❌ Spam y Promoción Agresiva</h3>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li>Enviar mensajes masivos no solicitados</li>
                                        <li>Promocionar productos o servicios no relacionados con el tango</li>
                                        <li>Publicar eventos falsos o engañosos</li>
                                        <li>Usar la plataforma para reclutar para otros servicios</li>
                                    </ul>
                                </div>

                                <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-6">
                                    <h3 className="text-rose-400 font-bold mb-3">❌ Fraude y Engaño</h3>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li>Crear perfiles falsos o suplantación de identidad</li>
                                        <li>Mentir sobre credenciales profesionales</li>
                                        <li>Publicar información falsa sobre eventos o servicios</li>
                                        <li>Manipular reviews o referencias</li>
                                    </ul>
                                </div>

                                <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-6">
                                    <h3 className="text-rose-400 font-bold mb-3">❌ Discriminación</h3>
                                    <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                                        <li>Lenguaje discriminatorio por género, raza, orientación sexual, religión, etc.</li>
                                        <li>Exclusión basada en características personales (excepto preferencias de baile legítimas)</li>
                                        <li>Comentarios despectivos sobre nacionalidades o culturas</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Sistema de Reportes</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Si experimentas o presencias una violación de este código:
                            </p>
                            <ol className="list-decimal list-inside text-gray-400 space-y-3">
                                <li className="leading-relaxed">
                                    <strong className="text-white">Bloquea al usuario</strong> - Puedes bloquear a cualquier usuario desde su perfil
                                </li>
                                <li className="leading-relaxed">
                                    <strong className="text-white">Reporta la conducta</strong> - Usa el botón &quot;Reportar&quot; y proporciona detalles específicos
                                </li>
                                <li className="leading-relaxed">
                                    <strong className="text-white">Preserva evidencia</strong> - Toma capturas de pantalla si es posible
                                </li>
                                <li className="leading-relaxed">
                                    <strong className="text-white">Espera nuestra respuesta</strong> - Revisamos todos los reportes en 48-72 horas
                                </li>
                            </ol>
                            <div className="bg-gold/10 border border-gold/20 rounded-xl p-4 mt-4">
                                <p className="text-gold text-sm">
                                    <strong>Confidencialidad:</strong> Todos los reportes son confidenciales.
                                    El usuario reportado no sabrá quién lo reportó.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Proceso de Moderación</h2>
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-gold font-bold text-sm">1</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold mb-1">Reporte Recibido</h3>
                                        <p className="text-gray-400 text-sm">El equipo de moderación recibe y revisa el reporte</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-gold font-bold text-sm">2</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold mb-1">Investigación</h3>
                                        <p className="text-gray-400 text-sm">Revisamos el contexto, historial y evidencia disponible</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-gold font-bold text-sm">3</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold mb-1">Decisión Contextual</h3>
                                        <p className="text-gray-400 text-sm">Tomamos decisiones caso por caso, no con algoritmos automáticos</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-gold font-bold text-sm">4</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold mb-1">Acción Tomada</h3>
                                        <p className="text-gray-400 text-sm">Aplicamos la sanción apropiada según la gravedad</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Consecuencias</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="text-left py-3 px-4 text-gold">Gravedad</th>
                                            <th className="text-left py-3 px-4 text-gold">Primera Vez</th>
                                            <th className="text-left py-3 px-4 text-gold">Reincidencia</th>
                                            <th className="text-left py-3 px-4 text-gold">Casos Graves</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-400">
                                        <tr className="border-b border-white/5">
                                            <td className="py-3 px-4">Leve</td>
                                            <td className="py-3 px-4">Advertencia</td>
                                            <td className="py-3 px-4">Suspensión 7 días</td>
                                            <td className="py-3 px-4">-</td>
                                        </tr>
                                        <tr className="border-b border-white/5">
                                            <td className="py-3 px-4">Moderada</td>
                                            <td className="py-3 px-4">Suspensión 7 días</td>
                                            <td className="py-3 px-4">Suspensión 30 días</td>
                                            <td className="py-3 px-4">-</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4">Grave</td>
                                            <td className="py-3 px-4">Suspensión 30 días</td>
                                            <td className="py-3 px-4">Eliminación permanente</td>
                                            <td className="py-3 px-4 text-rose-400">Eliminación inmediata</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif text-white mb-4">Apelaciones</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Si crees que una decisión de moderación fue injusta, puedes apelar enviando un email a:
                            </p>
                            <p className="text-gold">
                                <a href="mailto:support@tangobuddy.com" className="hover:underline">support@tangobuddy.com</a>
                            </p>
                            <p className="text-gray-500 text-sm mt-2">
                                Incluye tu ID de usuario, la fecha de la acción y una explicación detallada.
                                Revisaremos tu caso en 5-7 días hábiles.
                            </p>
                        </section>

                        <section className="bg-white/5 border border-white/5 rounded-2xl p-8">
                            <h2 className="text-2xl font-serif text-white mb-4 flex items-center gap-3">
                                <Users className="w-6 h-6 text-gold" />
                                Construyendo Comunidad Juntos
                            </h2>
                            <p className="text-gray-400 leading-relaxed">
                                Este código no es solo un conjunto de reglas, es un compromiso compartido para mantener
                                Tango Buddy como un espacio seguro, respetuoso y culturalmente auténtico.
                                Cada miembro de la comunidad juega un papel en preservar estos valores.
                            </p>
                            <p className="text-gray-400 leading-relaxed mt-4">
                                Gracias por ser parte de Tango Buddy y por ayudarnos a construir la mejor comunidad global de tango.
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
