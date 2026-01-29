"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
// Simplified Tabs components for now if UI ones are missing
import { RequestList } from "@/components/connections/request-list"
import { ChatInterface } from "@/components/connections/chat-interface"
import { MessageSquare, UserPlus, Loader2, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

const TabButton = ({ id, label, icon: Icon, count, activeTab, setActiveTab }: any) => (
    <button
        onClick={() => setActiveTab(id)}
        className={cn(
            "flex-1 flex items-center justify-center gap-2 py-4 border-b-2 transition-all relative min-w-[120px]",
            activeTab === id ? "border-gold text-gold" : "border-transparent text-gray-500 hover:text-gray-300"
        )}
    >
        <Icon className="w-4 h-4" />
        <span className="text-sm font-medium">{label}</span>
        {count > 0 && (
            <span className="absolute top-3 right-4 w-4 h-4 bg-burgundy text-[10px] text-white rounded-full flex items-center justify-center font-bold">
                {count}
            </span>
        )}
    </button>
)

export default function ConnectionsPage() {
    const [activeTab, setActiveTab] = useState("requests")
    const [pendingCount, setPendingCount] = useState(0)

    return (
        <div className="min-h-screen bg-charcoal flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto max-w-4xl px-0 sm:px-4 py-8 pt-20 flex flex-col">

                {/* Custom Tabs Header */}
                <div className="flex border-b border-white/5 bg-secondary/10 sticky top-16 z-30 overflow-x-auto no-scrollbar">
                    <TabButton
                        id="requests"
                        label="Solicitudes"
                        icon={UserPlus}
                        count={pendingCount}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                    />
                    <TabButton
                        id="active"
                        label="Conexiones"
                        icon={MessageSquare}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                    />
                    <TabButton
                        id="favorites"
                        label="Favoritos"
                        icon={Heart}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                    />
                </div>

                {/* Content Area */}
                <div className="flex-1 flex flex-col">
                    {activeTab === "active" ? (
                        <ChatInterface />
                    ) : activeTab === "requests" ? (
                        <RequestList setPendingCount={setPendingCount} />
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-20 text-center gap-4">
                            <Heart className="w-12 h-12 text-burgundy/20" />
                            <p className="text-gray-500 italic">Aquí aparecerán los perfiles que hayas guardado.</p>
                        </div>
                    )}
                </div>

            </main>

            <Footer />
        </div>
    )
}
