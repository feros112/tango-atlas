"use client"

import React, { Component, ReactNode } from "react"
import { AlertTriangle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Props {
    children: ReactNode
    fallback?: ReactNode
}

interface State {
    hasError: boolean
    error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        // Log error to console for debugging
        console.error("ErrorBoundary caught an error:", error, errorInfo)

        // In production, you could send this to an error tracking service
        // like Sentry, LogRocket, etc.
    }

    handleReset = () => {
        this.setState({ hasError: false, error: undefined })
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback
            }

            return (
                <div className="min-h-screen bg-charcoal flex items-center justify-center p-4">
                    <div className="max-w-md w-full bg-secondary/10 border border-white/5 rounded-3xl p-8 text-center space-y-6">
                        <div className="w-16 h-16 rounded-full bg-burgundy/10 border border-burgundy/20 flex items-center justify-center mx-auto">
                            <AlertTriangle className="w-8 h-8 text-burgundy" />
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-2xl font-serif text-white">
                                Algo salió mal
                            </h2>
                            <p className="text-gray-500 text-sm">
                                Ocurrió un error inesperado. Por favor, intenta recargar la página.
                            </p>
                        </div>

                        {process.env.NODE_ENV === "development" && this.state.error && (
                            <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-4 text-left">
                                <p className="text-xs font-mono text-rose-400 break-all">
                                    {this.state.error.message}
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 border-white/10 hover:bg-white/5"
                                onClick={() => window.location.href = "/"}
                            >
                                Ir al Inicio
                            </Button>
                            <Button
                                variant="default"
                                className="flex-1 bg-gold hover:bg-gold/90 text-charcoal font-bold"
                                onClick={this.handleReset}
                            >
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Reintentar
                            </Button>
                        </div>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}
