import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Search, MapPin, MessageSquare, Users, Globe, Calendar } from "lucide-react";
import { AdvertisingBanner } from "@/components/advertising/advertising-banner";
import { BannerDisplay } from "@/components/cms/banner-display";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          {/* Background Overlay */}
          <div className="absolute inset-0 bg-black/70 z-10" />
          {/* Hero Background Image */}
          <div className="absolute inset-0 bg-[url('/images/hero-background.jpg')] bg-cover bg-center" />

          <div className="container mx-auto px-4 z-20 text-center">
            <h1 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight animate-fade-in">
              Encuentra con quién bailar <br />
              tango, <span className="text-gold">donde estés.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light">
              TangoBuddy es una red global para conectar bailarines, prácticas y eventos. <br />
              <span className="text-gold/80">No es una app de citas. Es tango.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" className="px-10 py-6 text-lg" asChild>
                <Link href="/register">Crear mi perfil de tango</Link>
              </Button>
              <Button variant="goldOutline" size="lg" className="px-10 py-6 text-lg" asChild>
                <Link href="/events">Explorar eventos</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Global Strip */}
        <section className="bg-black py-8 border-y border-white/5">
          <div className="container mx-auto px-4 overflow-hidden">
            <div className="flex items-center justify-center gap-12 whitespace-nowrap animate-marquee">
              <span className="flex items-center gap-2 text-gray-400 font-medium">
                <MapPin className="w-4 h-4 text-gold" /> Conectando +50 ciudades
              </span>
              <span className="text-gray-700">|</span>
              <span className="text-gray-400">Buenos Aires</span>
              <span className="text-gray-400">Paris</span>
              <span className="text-gray-400">Berlin</span>
              <span className="text-gray-400">Tokyo</span>
              <span className="text-gray-400">New York</span>
              <span className="text-gray-400">Milan</span>
              <span className="text-gray-400">Madrid</span>
            </div>
          </div>
        </section>

        {/* CMS Banners - Top Position */}
        <section className="py-8 bg-background">
          <div className="container mx-auto px-4">
            <BannerDisplay position="homepage_top" />
          </div>
        </section>

        {/* How it Works */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-4xl text-center mb-16 underline-gold">¿Cómo funciona?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-burgundy/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-medium">1. Crea tu perfil</h3>
                <p className="text-gray-400 leading-relaxed">
                  Define tu rol, nivel, estilo y objetivos. Muestra quién eres en la pista de baile.
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-16 h-16 bg-burgundy/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-medium">2. Encuentra tu buddy</h3>
                <p className="text-gray-400 leading-relaxed">
                  Encuentra tu TangoBuddy con filtros reales (no apariencia) que coincidan con tus estilos.
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-16 h-16 bg-burgundy/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-medium">3. Conecta y coordina</h3>
                <p className="text-gray-400 leading-relaxed">
                  Conecta y coordina práctica, clase o milonga con respeto. El tango se organiza mejor así.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Is it for you? Segmentación */}
        <section className="py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-4xl text-center mb-16">¿Para quién es?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Local */}
              <div className="relative h-[300px] group overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-[url('/images/bailarin-local.png')] bg-cover bg-center grayscale transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 z-10" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                  <h4 className="text-xl font-serif text-gold mb-2">Bailarines locales</h4>
                  <p className="text-sm text-gray-300">Para quienes buscan practicar o ir a la milonga en su propia ciudad.</p>
                </div>
              </div>

              {/* Traveler */}
              <div className="relative h-[300px] group overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-[url('/images/viajero.png')] bg-cover bg-center grayscale transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 z-10" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                  <h4 className="text-xl font-serif text-gold mb-2">Viajeros del tango</h4>
                  <p className="text-sm text-gray-300">Anuncia tus viajes. Encuentra guías y partners antes de aterrizar.</p>
                </div>
              </div>

              {/* Organizer */}
              <div className="relative h-[300px] group overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-[url('/images/organizador.png')] bg-cover bg-center grayscale transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 z-10" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                  <h4 className="text-xl font-serif text-gold mb-2">Organizadores culturales</h4>
                  <p className="text-sm text-gray-300">Publica tus eventos en la agenda global y atrae visitas del mundo.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advertising Banner */}
        <AdvertisingBanner />

        {/* Call to Action Final */}
        <section className="py-24 bg-background text-center relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <Globe className="w-16 h-16 text-gold/30 mx-auto mb-8" />
            <h2 className="font-serif text-4xl mb-8">Únete a la red global de tango</h2>
            <Button variant="gold" size="lg" className="px-12 py-7 text-xl" asChild>
              <Link href="/register">Empezar ahora</Link>
            </Button>
          </div>
          {/* Abstract background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-burgundy/5 rounded-full blur-[100px] -z-0" />
        </section>
      </main>

      <Footer />
    </div>
  );
}

