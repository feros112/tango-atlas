"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import { Shield, Download, Trash2, Eye, Globe } from "lucide-react"

export default function PrivacyPage() {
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
                            Política de Privacidad
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Última actualización: Enero 2026
                        </p>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            En Tango Buddy, tu privacidad es fundamental. Esta política explica qué datos recolectamos,
                            cómo los usamos y cuáles son tus derechos.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="bg-white/5 border border-white/5 rounded-xl p-6">
                        <h3 className="text-white font-bold mb-4">Acceso Rápido</h3>
                        <div className="grid md:grid-cols-2 gap-3 text-sm">
                            <a href="#datos-recolectados" className="text-gold hover:underline">→ Qué datos recolectamos</a>
                            <a href="#como-usamos" className="text-gold hover:underline">→ Cómo usamos tus datos</a>
                            <a href="#tus-derechos" className="text-gold hover:underline">→ Tus derechos</a>
                            <a href="#cookies" className="text-gold hover:underline">→ Cookies y tracking</a>
                            <a href="#seguridad" className="text-gold hover:underline">→ Seguridad</a>
                            <a href="#contacto" className="text-gold hover:underline">→ Contacto</a>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-gold max-w-none space-y-8">

                        <section id="datos-recolectados">
                            <h2 className="text-2xl font-serif text-white mb-4">1. Datos que Recolectamos</h2>

                            <h3 className="text-xl text-gold mb-3">Datos que Proporcionas Directamente</h3>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li><strong className="text-white">Registro:</strong> Email, nombre, contraseña (encriptada), fecha de nacimiento</li>
                                <li><strong className="text-white">Perfil de Tango:</strong> Rol, nivel, estilos preferidos, bio, ciudad, país</li>
                                <li><strong className="text-white">Perfil Profesional:</strong> Roles profesionales, bio profesional, documentos de verificación</li>
                                <li><strong className="text-white">Contenido:</strong> Mensajes, eventos creados, servicios publicados, referencias</li>
                                <li><strong className="text-white">Pagos:</strong> Información de facturación (procesada por Stripe, no almacenada por nosotros)</li>
                            </ul>

                            <h3 className="text-xl text-gold mb-3 mt-6">Datos Recolectados Automáticamente</h3>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li><strong className="text-white">Uso:</strong> Páginas visitadas, clics, tiempo en la plataforma</li>
                                <li><strong className="text-white">Dispositivo:</strong> Tipo de dispositivo, navegador, sistema operativo</li>
                                <li><strong className="text-white">Ubicación:</strong> Ciudad y país (basado en IP, nunca dirección exacta)</li>
                                <li><strong className="text-white">Cookies:</strong> Ver nuestra <Link href="/legal/cookies" className="text-gold hover:underline">Política de Cookies</Link></li>
                            </ul>

                            <h3 className="text-xl text-gold mb-3 mt-6">Datos que NO Recolectamos</h3>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>❌ Dirección exacta o coordenadas GPS</li>
                                <li>❌ Número de teléfono (a menos que lo compartas voluntariamente)</li>
                                <li>❌ Información de tarjeta de crédito (procesada por Stripe)</li>
                                <li>❌ Datos sensibles de salud o biométricos</li>
                            </ul>
                        </section>

                        <section id="como-usamos">
                            <h2 className="text-2xl font-serif text-white mb-4">2. Cómo Usamos Tus Datos</h2>

                            <div className="space-y-4">
                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-white font-bold mb-2">🎯 Proporcionar el Servicio</h3>
                                    <p className="text-gray-400 text-sm">
                                        Matching de bailarines, descubrimiento de eventos, marketplace de servicios,
                                        comunicación entre usuarios.
                                    </p>
                                    <p className="text-gray-600 text-xs mt-2">Base legal: Ejecución de contrato (GDPR Art. 6.1.b)</p>
                                </div>

                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-white font-bold mb-2">🔒 Seguridad y Moderación</h3>
                                    <p className="text-gray-400 text-sm">
                                        Prevenir fraude, detectar conductas inapropiadas, moderar contenido,
                                        proteger a la comunidad.
                                    </p>
                                    <p className="text-gray-600 text-xs mt-2">Base legal: Interés legítimo (GDPR Art. 6.1.f)</p>
                                </div>

                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-white font-bold mb-2">📧 Comunicaciones</h3>
                                    <p className="text-gray-400 text-sm">
                                        Notificaciones de actividad, actualizaciones de producto, newsletters
                                        (solo si aceptaste recibirlas).
                                    </p>
                                    <p className="text-gray-600 text-xs mt-2">Base legal: Consentimiento (GDPR Art. 6.1.a)</p>
                                </div>

                                <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                                    <h3 className="text-white font-bold mb-2">📊 Mejora del Producto</h3>
                                    <p className="text-gray-400 text-sm">
                                        Análisis de uso, optimización de features, desarrollo de nuevas funcionalidades.
                                    </p>
                                    <p className="text-gray-600 text-xs mt-2">Base legal: Interés legítimo (GDPR Art. 6.1.f)</p>
                                </div>
                            </div>
                        </section>

                        <section id="compartir-datos">
                            <h2 className="text-2xl font-serif text-white mb-4">3. Con Quién Compartimos Tus Datos</h2>

                            <h3 className="text-xl text-gold mb-3">Compartimos con:</h3>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li><strong className="text-white">Otros Usuarios:</strong> Información de perfil público, eventos, servicios</li>
                                <li><strong className="text-white">Proveedores de Servicios:</strong> Hosting (Vercel/Railway), pagos (Stripe), email (SendGrid)</li>
                                <li><strong className="text-white">Autoridades:</strong> Solo si es legalmente requerido</li>
                            </ul>

                            <h3 className="text-xl text-gold mb-3 mt-6">NO compartimos con:</h3>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>❌ Anunciantes o terceros para marketing</li>
                                <li>❌ Data brokers o agregadores de datos</li>
                                <li>❌ Redes sociales (excepto si tú compartes)</li>
                            </ul>
                        </section>

                        <section id="tus-derechos">
                            <h2 className="text-2xl font-serif text-white mb-4 flex items-center gap-3">
                                <Eye className="w-6 h-6 text-gold" />
                                4. Tus Derechos
                            </h2>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2 flex items-center gap-2">
                                        <Eye className="w-4 h-4" />
                                        Acceso
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Ver todos tus datos personales en cualquier momento desde tu perfil.
                                    </p>
                                </div>

                                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2 flex items-center gap-2">
                                        <Download className="w-4 h-4" />
                                        Portabilidad
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Descargar todos tus datos en formato JSON desde <code className="text-xs bg-white/10 px-1 rounded">/me/settings</code>
                                    </p>
                                </div>

                                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Rectificación</h3>
                                    <p className="text-gray-400 text-sm">
                                        Editar tu información en cualquier momento desde tu perfil.
                                    </p>
                                </div>

                                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2 flex items-center gap-2">
                                        <Trash2 className="w-4 h-4" />
                                        Eliminación
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Eliminar tu cuenta permanentemente desde <code className="text-xs bg-white/10 px-1 rounded">/me/settings</code>
                                    </p>
                                </div>

                                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Oposición</h3>
                                    <p className="text-gray-400 text-sm">
                                        Oponerte a ciertos usos de tus datos (ej: marketing).
                                    </p>
                                </div>

                                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4">
                                    <h3 className="text-gold font-bold mb-2">Limitación</h3>
                                    <p className="text-gray-400 text-sm">
                                        Solicitar que limitemos el procesamiento de tus datos.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-burgundy/10 border border-burgundy/20 rounded-xl p-6 mt-6">
                                <h3 className="text-burgundy font-bold mb-2">🇪🇺 Derechos GDPR (Europa)</h3>
                                <p className="text-gray-400 text-sm">
                                    Si resides en la UE, tienes derechos adicionales bajo el GDPR.
                                    Puedes presentar una queja ante tu autoridad de protección de datos local.
                                </p>
                            </div>

                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 mt-4">
                                <h3 className="text-blue-400 font-bold mb-2">🇺🇸 Derechos CCPA (California)</h3>
                                <p className="text-gray-400 text-sm">
                                    Si resides en California, tienes derecho a saber qué datos vendemos (ninguno)
                                    y a optar por no vender tus datos personales.
                                </p>
                                <Link href="/legal/do-not-sell" className="text-blue-400 hover:underline text-sm mt-2 inline-block">
                                    → No vender mis datos
                                </Link>
                            </div>
                        </section>

                        <section id="retencion">
                            <h2 className="text-2xl font-serif text-white mb-4">5. Retención de Datos</h2>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li><strong className="text-white">Cuenta activa:</strong> Mientras uses Tango Buddy</li>
                                <li><strong className="text-white">Cuenta eliminada:</strong> 30 días para eliminación completa</li>
                                <li><strong className="text-white">Mensajes:</strong> Anonimizados al eliminar cuenta</li>
                                <li><strong className="text-white">Audit logs:</strong> 2 años para cumplimiento legal</li>
                                <li><strong className="text-white">Datos de pago:</strong> Según requerimientos fiscales (7 años)</li>
                            </ul>
                        </section>

                        <section id="seguridad">
                            <h2 className="text-2xl font-serif text-white mb-4">6. Seguridad</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Implementamos medidas técnicas y organizativas para proteger tus datos:
                            </p>
                            <ul className="list-disc list-inside text-gray-400 space-y-2">
                                <li>🔒 HTTPS obligatorio en toda la plataforma</li>
                                <li>🔐 Contraseñas encriptadas con bcrypt</li>
                                <li>🛡️ Control de acceso basado en roles (RBAC)</li>
                                <li>📝 Audit logs de todas las acciones administrativas</li>
                                <li>⚡ Rate limiting para prevenir ataques</li>
                                <li>🔍 Monitoreo continuo de seguridad</li>
                            </ul>
                        </section>

                        <section id="transferencias">
                            <h2 className="text-2xl font-serif text-white mb-4 flex items-center gap-3">
                                <Globe className="w-6 h-6 text-gold" />
                                7. Transferencias Internacionales
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Tango Buddy opera globalmente. Tus datos pueden ser transferidos y procesados en países
                                fuera de tu residencia. Usamos Cláusulas Contractuales Tipo (SCC) aprobadas por la UE
                                para proteger tus datos en transferencias internacionales.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                <strong className="text-white">Subprocesadores:</strong> Vercel (USA), Stripe (USA), SendGrid (USA)
                            </p>
                        </section>

                        <section id="menores">
                            <h2 className="text-2xl font-serif text-white mb-4">8. Menores de Edad</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Tango Buddy es solo para mayores de 18 años. No recolectamos intencionalmente datos
                                de menores. Si descubrimos que un menor nos proporcionó datos, los eliminaremos inmediatamente.
                            </p>
                        </section>

                        <section id="cambios">
                            <h2 className="text-2xl font-serif text-white mb-4">9. Cambios a esta Política</h2>
                            <p className="text-gray-400 leading-relaxed">
                                Podemos actualizar esta política ocasionalmente. Te notificaremos de cambios significativos
                                por email o mediante un aviso en la plataforma. La fecha de &quot;Última actualización&quot; al inicio
                                de esta página indica cuándo fue modificada por última vez.
                            </p>
                        </section>

                        <section id="contacto">
                            <h2 className="text-2xl font-serif text-white mb-4">10. Contacto</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Para ejercer tus derechos o hacer preguntas sobre privacidad:
                            </p>
                            <div className="bg-white/5 border border-white/5 rounded-xl p-6 space-y-2">
                                <p className="text-gray-400">
                                    <strong className="text-white">Email General:</strong>{" "}
                                    <a href="mailto:privacy@tangobuddy.com" className="text-gold hover:underline">
                                        privacy@tangobuddy.com
                                    </a>
                                </p>
                                <p className="text-gray-400">
                                    <strong className="text-white">Derechos de Datos (ARCO):</strong>{" "}
                                    <a href="mailto:privacy@tangobuddy.com" className="text-gold hover:underline">
                                        privacy@tangobuddy.com
                                    </a>
                                </p>
                                <p className="text-gray-400">
                                    <strong className="text-white">GDPR (Europa):</strong>{" "}
                                    <a href="mailto:privacy@tangobuddy.com" className="text-gold hover:underline">
                                        privacy@tangobuddy.com
                                    </a>
                                </p>
                                <p className="text-gray-400">
                                    <strong className="text-white">Seguridad:</strong>{" "}
                                    <a href="mailto:security@tangobuddy.com" className="text-gold hover:underline">
                                        security@tangobuddy.com
                                    </a>
                                </p>
                            </div>
                        </section>

                    </div>

                    {/* Footer Links */}
                    <div className="pt-8 border-t border-white/10">
                        <div className="flex flex-wrap gap-4 justify-center text-sm">
                            <Link href="/legal/terms" className="text-gray-500 hover:text-gold transition-colors">
                                Términos de Servicio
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
