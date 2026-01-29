import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
    return (
        <footer className="bg-secondary text-gray-400 py-12 border-t border-white/5">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Brand */}
                <div className="col-span-1 md:col-span-1">
                    <Logo />
                    <p className="text-sm text-gray-500 mb-4">
                        The Global Tango Network. <br />
                        Hecho con respeto por la tradición.
                    </p>
                    <span className="text-xs text-gray-600 block">
                        © {new Date().getFullYear()} Tango Buddy
                    </span>
                </div>

                {/* Links 1 */}
                <div>
                    <h4 className="text-white text-sm font-medium mb-4">Plataforma</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/marketplace" className="hover:text-gold transition-colors">Marketplace</Link></li>
                        <li><Link href="/events" className="hover:text-gold transition-colors">Eventos</Link></li>
                        <li><Link href="/pricing" className="hover:text-gold transition-colors">Pricing</Link></li>
                    </ul>
                </div>

                {/* Links 2 - Legal */}
                <div>
                    <h4 className="text-white text-sm font-medium mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/legal/terms" className="hover:text-gold transition-colors">Términos de Servicio</Link></li>
                        <li><Link href="/legal/privacy" className="hover:text-gold transition-colors">Privacidad</Link></li>
                        <li><Link href="/legal/conduct" className="hover:text-gold transition-colors">Código de Conducta</Link></li>
                        <li><Link href="/legal/no-dating" className="hover:text-gold transition-colors">No Dating Policy</Link></li>
                        <li><Link href="/legal/cookies" className="hover:text-gold transition-colors">Cookies</Link></li>
                    </ul>
                </div>

                {/* Social / Contact */}
                <div>
                    <h4 className="text-white text-sm font-medium mb-4">Contacto</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a href="mailto:hola@tangobuddy.com" className="hover:text-gold transition-colors">
                                hola@tangobuddy.com
                            </a>
                        </li>
                        <li>
                            <a href="mailto:support@tangobuddy.com" className="hover:text-gold transition-colors">
                                support@tangobuddy.com
                            </a>
                        </li>
                    </ul>
                </div>

            </div>
        </footer>
    );
}
