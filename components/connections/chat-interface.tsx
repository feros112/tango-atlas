"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Send, User, ChevronLeft, MoreVertical, Shield, MessageSquare, Loader2 as LucideLoader } from "lucide-react"
import { cn } from "@/lib/utils"

export function ChatInterface() {
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
    const [connections, setConnections] = useState<any[]>([])
    const [messages, setMessages] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [sending, setSending] = useState(false)
    const [newMessage, setNewMessage] = useState("")
    const scrollRef = useRef<HTMLDivElement>(null)

    const fetchConnections = async () => {
        try {
            const res = await fetch("/api/connections?status=ACCEPTED")
            const data = await res.json()
            setConnections(data)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const fetchMessages = async (userId: string) => {
        try {
            const res = await fetch(`/api/messages/${userId}`)
            const data = await res.json()
            setMessages(data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchConnections()
    }, [])

    useEffect(() => {
        if (selectedUserId) {
            fetchMessages(selectedUserId)
            const interval = setInterval(() => fetchMessages(selectedUserId), 5000) // Poll for new messages
            return () => clearInterval(interval)
        }
    }, [selectedUserId])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newMessage.trim() || !selectedUserId || sending) return

        setSending(true)
        try {
            const res = await fetch(`/api/messages`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    receiverId: selectedUserId,
                    content: newMessage
                })
            })
            if (res.ok) {
                const msg = await res.json()
                setMessages([...messages, msg])
                setNewMessage("")
            }
        } catch (err) {
            console.error(err)
        } finally {
            setSending(false)
        }
    }

    const getPartnerInfo = (conn: any) => {
        // Find the other person in the connection
        // (Assuming current user info is available or we just compare IDs)
        // Hardcoded check for MVP: the one that is NOT the requester is usually the partner if I am requester
        // In real app we compare IDs with session.user.id
        return conn.receiver.tangoProfile ? conn.receiver : conn.requester
    }

    if (loading) return (
        <div className="flex-1 flex items-center justify-center">
            <LucideLoader className="w-8 h-8 text-gold animate-spin" />
        </div>
    )

    return (
        <div className="flex-1 flex overflow-hidden h-[calc(100vh-160px)] sm:h-[600px] border border-white/5 rounded-xl bg-secondary/5 mt-4">

            {/* Sidebar: Chat List */}
            <div className={cn(
                "w-full sm:w-80 border-r border-white/5 flex flex-col bg-secondary/10",
                selectedUserId ? "hidden sm:flex" : "flex"
            )}>
                <div className="p-4 border-b border-white/5">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Conversaciones</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {connections.length === 0 ? (
                        <div className="p-8 text-center text-gray-600 text-sm">
                            Aún no tienes conexiones activas.
                        </div>
                    ) : (
                        connections.map(conn => {
                            const partner = getPartnerInfo(conn)
                            return (
                                <div
                                    key={conn.id}
                                    onClick={() => setSelectedUserId(partner.id)}
                                    className={cn(
                                        "p-4 flex items-center gap-3 cursor-pointer hover:bg-white/5 transition-colors border-b border-white/5",
                                        selectedUserId === partner.id ? "bg-white/5 border-r-2 border-r-gold" : ""
                                    )}
                                >
                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-800 shrink-0">
                                        {partner.image ? <img src={partner.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><User className="w-5 h-5 text-gray-700" /></div>}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline">
                                            <span className="text-sm font-medium text-white truncate">{partner.name}</span>
                                        </div>
                                        <p className="text-xs text-gray-500 truncate">Haga clic para chatear</p>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>

            {/* Main: Chat Window */}
            <div className={cn(
                "flex-1 flex flex-col bg-charcoal/40",
                !selectedUserId ? "hidden sm:flex items-center justify-center text-gray-600" : "flex"
            )}>
                {selectedUserId ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-secondary/5">
                            <div className="flex items-center gap-3">
                                <button onClick={() => setSelectedUserId(null)} className="sm:hidden text-gray-500 mr-2">
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <span className="font-serif text-white">Chat</span>
                            </div>
                            <MoreVertical className="w-5 h-5 text-gray-600" />
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                            <div className="text-center py-8">
                                <p className="text-[10px] text-gray-600 uppercase tracking-widest bg-secondary/30 inline-block px-4 py-1 rounded-full border border-white/5">
                                    Conexión establecida. Planifiquen su próxima tanda.
                                </p>
                            </div>

                            {messages.map((msg) => {
                                const isMe = msg.senderId !== selectedUserId
                                return (
                                    <div key={msg.id} className={cn(
                                        "flex",
                                        isMe ? "justify-end" : "justify-start"
                                    )}>
                                        <div className={cn(
                                            "max-w-[80%] p-3 rounded-2xl text-sm shadow-sm",
                                            isMe
                                                ? "bg-burgundy text-white rounded-tr-none border border-white/5"
                                                : "bg-[#2C2C2C] text-gray-200 rounded-tl-none border border-white/5"
                                        )}>
                                            {msg.body}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 bg-secondary/10 flex gap-2">
                            <Input
                                placeholder="Escribe un mensaje..."
                                className="bg-charcoal border-white/10 text-white"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                            />
                            <Button type="submit" variant="gold" size="icon" disabled={sending || !newMessage.trim()}>
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-4">
                        <MessageSquare className="w-12 h-12 text-gray-800" />
                        <p className="font-serif">Selecciona un partner para conversar</p>
                    </div>
                )}
            </div>

        </div>
    )
}

// End of ChatInterface
