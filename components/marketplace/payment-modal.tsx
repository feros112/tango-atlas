"use client"

import { useState } from "react"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, Lock } from "lucide-react"
import { useToast } from "@/components/ui/toast-provider"

// Initialize Stripe outside of component
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface PaymentModalProps {
    clientSecret: string
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
    amount: string
    currency: string
}

function CheckoutForm({ onSuccess, amount, currency }: { onSuccess: () => void, amount: string, currency: string }) {
    const stripe = useStripe()
    const elements = useElements()
    const { showToast } = useToast()
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!stripe || !elements) return

        setIsLoading(true)

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: `${window.location.origin}/marketplace/success`,
            },
            redirect: "if_required", // Prevent redirect if not 3DS
        })

        if (error) {
            showToast("error", error.message || "Payment failed")
            setIsLoading(false)
        } else {
            // Payment succeeded
            onSuccess()
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-center mb-4 text-sm text-gray-400">
                    <span>Total a pagar</span>
                    <span className="text-xl font-serif text-white">{amount} {currency}</span>
                </div>
                <PaymentElement
                    options={{
                        layout: "tabs",
                    }}
                />
            </div>

            <Button
                type="submit"
                disabled={!stripe || isLoading}
                className="w-full bg-gold hover:bg-gold/90 text-charcoal font-bold h-12"
            >
                {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                    <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Pagar {amount} {currency}
                    </div>
                )}
            </Button>

            <p className="text-[10px] text-center text-gray-500">
                Pagos seguros procesados por Stripe. Tango Buddy no almacena tu información financiera.
            </p>
        </form>
    )
}

export function PaymentModal({ clientSecret, isOpen, onClose, onSuccess, amount, currency }: PaymentModalProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md bg-charcoal border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle className="font-serif text-2xl text-center">Confirmar Reserva</DialogTitle>
                </DialogHeader>

                {clientSecret && (
                    <Elements
                        stripe={stripePromise}
                        options={{
                            clientSecret,
                            appearance: {
                                theme: 'night',
                                variables: {
                                    colorPrimary: '#C5A059',
                                    colorBackground: '#1a1a1a',
                                    colorText: '#ffffff',
                                    colorDanger: '#df1b41',
                                    fontFamily: 'serif', // Fallback as custom fonts need more config in Stripe
                                    spacingUnit: '4px',
                                    borderRadius: '8px',
                                }
                            }
                        }}
                    >
                        <CheckoutForm onSuccess={onSuccess} amount={amount} currency={currency} />
                    </Elements>
                )}
            </DialogContent>
        </Dialog>
    )
}
