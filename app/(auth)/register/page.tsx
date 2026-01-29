import { RegisterForm } from "@/components/auth/register-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function RegisterPage() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center p-4 bg-charcoal">
            <div className="w-full max-w-sm space-y-6">
                {/* Logo and Home Link */}
                <Link href="/" className="flex items-center justify-center gap-2 group">
                    <span className="text-3xl font-serif text-gold group-hover:text-gold/80 transition-colors">
                        Tango Buddy
                    </span>
                </Link>
            </div>
            <div className="w-full max-w-sm space-y-6">
                <Card className="mx-auto max-w-sm w-full border-white/5 bg-secondary/10 text-white shadow-2xl">
                    <CardHeader>
                        <CardTitle className="text-2xl font-serif text-center">Bienvenido a TangoBuddy</CardTitle>
                        <CardDescription className="text-center text-gray-400">
                            Tu perfil está pensado para bailar, aprender y compartir pista.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RegisterForm />
                        <div className="mt-4 text-center text-sm text-gray-500">
                            ¿Ya tienes una cuenta?{" "}
                            <Link href="/login" className="text-gold underline hover:text-gold/80 transition-colors">
                                Inicia sesión
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
