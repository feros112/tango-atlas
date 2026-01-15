"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import { LayoutDashboard, User as UserIcon, LogOut, Menu, Briefcase } from "lucide-react";
import { UniversalSearch } from "@/components/search/universal-search";
import { NotificationCenter } from "@/components/notifications/notification-center";
import { AnnouncementDisplay } from "@/components/cms/announcement-display";

export function Navbar() {
    const { data: session } = useSession();

    // @ts-ignore
    const isOrganizer = session?.user?.subscriptionTier === "ORGANIZER" || session?.user?.role === "ADMIN";

    return (
        <nav className="fixed top-0 w-full z-50 bg-charcoal/80 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <AnnouncementDisplay position="navbar" />
                {/* Brand */}
                <Link href="/" className="font-serif text-2xl tracking-tight text-white hover:text-gold transition-colors">
                    TangoAtlas
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 flex-1 justify-center max-w-2xl mx-auto">
                    <UniversalSearch />
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <Link href="/events" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                        Explorar Eventos
                    </Link>
                    <Link href="/marketplace" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                        Marketplace
                    </Link>
                    <Link href="/search" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                        Buscar Bailarines
                    </Link>

                    <div className="flex items-center gap-4 ml-4">
                        {session ? (
                            <>
                                {isOrganizer ? (
                                    <Link href="/organizer/dashboard" className="text-sm font-medium text-gold hover:text-gold/80 transition-colors flex items-center gap-2">
                                        <LayoutDashboard className="w-4 h-4" /> Panel
                                    </Link>
                                ) : (
                                    <Link href="/pricing" className="text-sm font-medium text-gold hover:text-gold/80 transition-colors">
                                        Subir a Pro
                                    </Link>
                                )}
                                <NotificationCenter />
                                <Link href="/me/bookings" title="Mis Reservas">
                                    <Briefcase className="w-5 h-5 text-gray-400 hover:text-gold transition-colors" />
                                </Link>
                                <Link href={`/profiles/${session.user.id}`} title="Ver mi perfil">
                                    <UserIcon className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                                </Link>
                                <Button variant="ghost" size="icon" onClick={() => signOut()} title="Cerrar Sesión">
                                    <LogOut className="w-4 h-4 text-gray-500 hover:text-burgundy" />
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                                    Iniciar Sesión
                                </Link>
                                <Button variant="gold" size="sm" asChild>
                                    <Link href="/register">
                                        Unirse
                                    </Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden">
                    <Button variant="ghost" size="sm" className="text-white">
                        <Menu className="w-6 h-6" />
                    </Button>
                </div>
            </div>
        </nav>
    );
}
