import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Image as ImageIcon, Plus, TrendingUp, Eye } from "lucide-react"

export default function AdminCMSDashboard() {
    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-serif text-white mb-2">CMS Dashboard</h1>
                <p className="text-gray-400">Gestiona el contenido de Tango Buddy sin tocar código</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-secondary/30 border border-white/10 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                            <ImageIcon className="w-6 h-6 text-gold" />
                        </div>
                        <span className="text-2xl font-bold text-white">0</span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Banners Activos</h3>
                    <p className="text-xs text-gray-500">Gestiona banners publicitarios</p>
                </div>

                <div className="bg-secondary/30 border border-white/10 rounded-xl p-6 opacity-50">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-blue-400" />
                        </div>
                        <span className="text-2xl font-bold text-white">0</span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Anuncios</h3>
                    <p className="text-xs text-gray-500">Próximamente</p>
                </div>

                <div className="bg-secondary/30 border border-white/10 rounded-xl p-6 opacity-50">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                            <Eye className="w-6 h-6 text-purple-400" />
                        </div>
                        <span className="text-2xl font-bold text-white">-</span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Configuración</h3>
                    <p className="text-xs text-gray-500">Próximamente</p>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-secondary/30 border border-white/10 rounded-xl p-6">
                <h2 className="text-xl font-serif text-white mb-4">Acciones Rápidas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="goldOutline" className="justify-start h-auto py-4" asChild>
                        <Link href="/admin/cms/banners/new">
                            <Plus className="w-5 h-5 mr-3" />
                            <div className="text-left">
                                <div className="font-medium">Crear Nuevo Banner</div>
                                <div className="text-xs text-gray-400 font-normal">Agrega un banner publicitario</div>
                            </div>
                        </Link>
                    </Button>

                    <Button variant="outline" className="justify-start h-auto py-4 opacity-50 cursor-not-allowed">
                        <Plus className="w-5 h-5 mr-3" />
                        <div className="text-left">
                            <div className="font-medium">Crear Anuncio</div>
                            <div className="text-xs text-gray-400 font-normal">Próximamente</div>
                        </div>
                    </Button>
                </div>
            </div>

            {/* Getting Started Guide */}
            <div className="mt-8 bg-gradient-to-br from-gold/10 to-burgundy/10 border border-gold/30 rounded-xl p-6">
                <h2 className="text-xl font-serif text-white mb-3">🎉 Bienvenido al CMS de Tango Buddy</h2>
                <p className="text-gray-300 mb-4">
                    Ahora puedes gestionar el contenido de tu sitio sin necesidad de tocar código.
                    Comienza creando tu primer banner publicitario.
                </p>
                <div className="space-y-2 text-sm text-gray-400">
                    <p>✅ <strong className="text-white">Banners:</strong> Gestiona espacios publicitarios en la homepage</p>
                    <p>⏳ <strong className="text-white">Anuncios:</strong> Próximamente - Notificaciones globales</p>
                    <p>⏳ <strong className="text-white">Configuración:</strong> Próximamente - Ajustes del sitio</p>
                </div>
            </div>
        </div>
    )
}
