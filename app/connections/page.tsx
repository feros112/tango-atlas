"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
// Simplified Tabs components for now if UI ones are missing
import { RequestList } from "@/components/connections/request-list"
import { ChatInterface } from "@/components/connections/chat-interface"
import { MessageSquare, UserPlus, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ConnectionsPage() {
    const [activeTab, setActiveTab] = useState("active")
    const [pendingCount, setPendingCount] = useState(0)

    // Simplified Tabs components for now if UI ones are missing
    const TabButton = ({ id, label, icon: Icon, count }: any) => (
        <button
            onClick={() => setActiveTab(id)}
            className={cn(
                "flex-1 flex items-center justify-center gap-2 py-4 border-b-2 transition-all relative",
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

    return (
        <div className="min-h-screen bg-charcoal flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto max-w-4xl px-0 sm:px-4 py-8 pt-20 flex flex-col">

                {/* Custom Tabs Header */}
                <div className="flex border-b border-white/5 bg-secondary/10 sticky top-16 z-30">
                    <TabButton
                        id="active"
                        label="Activas"
                        icon={MessageSquare}
                    />
                    <TabButton
                        id="requests"
                        label="Solicitudes"
                        icon={UserPlus}
                        count={pendingCount}
                    />
                </div>

                {/* Content Area */}
                <div className="flex-1 flex flex-col">
                    {activeTab === "active" ? (
                        <ChatInterface />
                    ) : (
                        <RequestList setPendingCount={setPendingCount} />
                    )}
                </div>

            </main>

            <Footer />
        </div>
    )
}
