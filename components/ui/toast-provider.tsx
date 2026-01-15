"use client"

import { createContext, useContext, useState, useCallback, ReactNode } from "react"
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react"
import { cn } from "@/lib/utils"

type ToastType = "success" | "error" | "warning" | "info"

interface Toast {
    id: string
    type: ToastType
    message: string
}

interface ToastContextType {
    showToast: (type: ToastType, message: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function useToast() {
    const context = useContext(ToastContext)
    if (!context) {
        throw new Error("useToast must be used within ToastProvider")
    }
    return context
}

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])

    const showToast = useCallback((type: ToastType, message: string) => {
        const id = Math.random().toString(36).substring(7)
        setToasts(prev => [...prev, { id, type, message }])

        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id))
        }, 5000)
    }, [])

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }

    const getToastStyles = (type: ToastType) => {
        switch (type) {
            case "success":
                return "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
            case "error":
                return "bg-rose-500/10 border-rose-500/20 text-rose-500"
            case "warning":
                return "bg-amber-500/10 border-amber-500/20 text-amber-500"
            case "info":
                return "bg-blue-500/10 border-blue-500/20 text-blue-400"
        }
    }

    const getToastIcon = (type: ToastType) => {
        switch (type) {
            case "success":
                return <CheckCircle2 className="w-5 h-5" />
            case "error":
                return <XCircle className="w-5 h-5" />
            case "warning":
                return <AlertTriangle className="w-5 h-5" />
            case "info":
                return <Info className="w-5 h-5" />
        }
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {/* Toast Container */}
            <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-md">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={cn(
                            "flex items-center gap-3 p-4 rounded-2xl border backdrop-blur-md shadow-2xl animate-in slide-in-from-right-full duration-300",
                            getToastStyles(toast.type)
                        )}
                    >
                        <div className="flex-shrink-0">
                            {getToastIcon(toast.type)}
                        </div>
                        <p className="flex-1 text-sm font-medium text-white">
                            {toast.message}
                        </p>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="flex-shrink-0 hover:opacity-70 transition-opacity"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    )
}
