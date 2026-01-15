"use client"

import { useState, useEffect } from "react"
import { Bell, CheckCircle2, XCircle, Shield, Calendar, User, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Notification {
    id: string
    type: string
    title: string
    content: string
    read: boolean
    createdAt: string
    metadata?: any
}

export function NotificationCenter() {
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState<Notification[]>([])
    const [unreadCount, setUnreadCount] = useState(0)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchNotifications()
        // Poll for new notifications every 30 seconds
        const interval = setInterval(fetchNotifications, 30000)
        return () => clearInterval(interval)
    }, [])

    const fetchNotifications = async () => {
        try {
            const res = await fetch("/api/notifications")
            if (res.ok) {
                const data = await res.json()
                setNotifications(data.notifications)
                setUnreadCount(data.unreadCount)
            }
        } catch (error) {
            console.error("Error fetching notifications:", error)
        }
    }

    const markAsRead = async (notificationId: string) => {
        try {
            const res = await fetch("/api/notifications", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ notificationId })
            })
            if (res.ok) {
                setNotifications(prev =>
                    prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
                )
                setUnreadCount(prev => Math.max(0, prev - 1))
            }
        } catch (error) {
            console.error("Error marking notification as read:", error)
        }
    }

    const markAllAsRead = async () => {
        try {
            const res = await fetch("/api/notifications", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ markAllAsRead: true })
            })
            if (res.ok) {
                setNotifications(prev => prev.map(n => ({ ...n, read: true })))
                setUnreadCount(0)
            }
        } catch (error) {
            console.error("Error marking all as read:", error)
        }
    }

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case "BOOKING_UPDATE":
                return <Calendar className="w-5 h-5 text-gold" />
            case "VERIFICATION_UPDATE":
                return <Shield className="w-5 h-5 text-gold" />
            case "CONNECTION_REQUEST":
                return <User className="w-5 h-5 text-blue-400" />
            default:
                return <Bell className="w-5 h-5 text-gray-500" />
        }
    }

    const getRelativeTime = (dateString: string) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

        if (diffInSeconds < 60) return "Hace un momento"
        if (diffInSeconds < 3600) return `Hace ${Math.floor(diffInSeconds / 60)} min`
        if (diffInSeconds < 86400) return `Hace ${Math.floor(diffInSeconds / 3600)} h`
        if (diffInSeconds < 604800) return `Hace ${Math.floor(diffInSeconds / 86400)} días`
        return date.toLocaleDateString()
    }

    return (
        <div className="relative">
            {/* Bell Icon with Badge */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 rounded-full hover:bg-white/5 transition-colors"
            >
                <Bell className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                {unreadCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-burgundy text-white text-[10px] font-bold">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </Badge>
                )}
            </button>

            {/* Dropdown Panel */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Notification Panel */}
                    <div className="absolute right-0 mt-2 w-96 bg-charcoal border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                        {/* Header */}
                        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-secondary/10">
                            <h3 className="text-white font-bold text-sm uppercase tracking-widest">Notificaciones</h3>
                            {unreadCount > 0 && (
                                <button
                                    onClick={markAllAsRead}
                                    className="text-xs text-gold hover:text-gold/80 transition-colors font-bold uppercase tracking-widest"
                                >
                                    Marcar todas
                                </button>
                            )}
                        </div>

                        {/* Notification List */}
                        <div className="max-h-96 overflow-y-auto">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <Loader2 className="w-6 h-6 text-gold animate-spin" />
                                </div>
                            ) : notifications.length === 0 ? (
                                <div className="py-12 text-center">
                                    <Bell className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                                    <p className="text-gray-500 text-sm">No tienes notificaciones</p>
                                </div>
                            ) : (
                                notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={cn(
                                            "p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer",
                                            !notification.read && "bg-gold/5"
                                        )}
                                        onClick={() => {
                                            if (!notification.read) markAsRead(notification.id)
                                            setIsOpen(false)
                                        }}
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex-shrink-0 mt-1">
                                                {getNotificationIcon(notification.type)}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2 mb-1">
                                                    <h4 className="text-white text-sm font-bold">{notification.title}</h4>
                                                    {!notification.read && (
                                                        <div className="w-2 h-2 rounded-full bg-burgundy flex-shrink-0 mt-1" />
                                                    )}
                                                </div>
                                                <p className="text-gray-400 text-xs leading-relaxed mb-2">
                                                    {notification.content}
                                                </p>
                                                <p className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">
                                                    {getRelativeTime(notification.createdAt)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {notifications.length > 0 && (
                            <div className="p-3 border-t border-white/5 bg-secondary/5">
                                <Link
                                    href="/notifications"
                                    className="block text-center text-xs text-gold hover:text-gold/80 transition-colors font-bold uppercase tracking-widest"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Ver todas las notificaciones
                                </Link>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    )
}
