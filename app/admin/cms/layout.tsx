import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { LayoutDashboard, Image as ImageIcon, Megaphone, Settings, Home } from "lucide-react"

export default async function AdminCMSLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        redirect("/")
    }

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <aside className="w-64 bg-secondary/30 border-r border-white/10 flex flex-col">
                {/* Logo/Header */}
                <div className="p-6 border-b border-white/10">
                    <Link href="/" className="flex items-center gap-2 text-gold hover:text-gold/80 transition-colors">
                        <Home className="w-5 h-5" />
                        <span className="font-serif text-xl">Tango Buddy</span>
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">CMS Admin Panel</p>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4">
                    <div className="space-y-1">
                        <Link
                            href="/admin/cms"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                            <LayoutDashboard className="w-5 h-5" />
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            href="/admin/cms/banners"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                            <ImageIcon className="w-5 h-5" />
                            <span>Banners</span>
                        </Link>

                        <Link
                            href="/admin/cms/announcements"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                            <Megaphone className="w-5 h-5" />
                            <span>Anuncios</span>
                        </Link>

                        <Link
                            href="/admin/cms/settings"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-colors opacity-50 cursor-not-allowed"
                        >
                            <Settings className="w-5 h-5" />
                            <span>Configuración</span>
                            <span className="ml-auto text-xs bg-gray-700 px-2 py-1 rounded">Próximamente</span>
                        </Link>
                    </div>
                </nav>

                {/* User Info */}
                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-medium">
                            {session.user.name?.[0]?.toUpperCase() || "A"}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{session.user.name}</p>
                            <p className="text-xs text-gray-500">Administrador</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    )
}
