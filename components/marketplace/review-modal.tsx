"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, Loader2 } from "lucide-react"
import { useToast } from "@/components/ui/toast-provider"
import { cn } from "@/lib/utils"

interface ReviewModalProps {
    isOpen: boolean
    onClose: () => void
    bookingId: string
    serviceTitle: string
    onSuccess: () => void
}

export function ReviewModal({ isOpen, onClose, bookingId, serviceTitle, onSuccess }: ReviewModalProps) {
    const { showToast } = useToast()
    const [rating, setRating] = useState(0)
    const [hoverRating, setHoverRating] = useState(0)
    const [comment, setComment] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (rating === 0) {
            showToast("error", "Por favor selecciona una calificación")
            return
        }

        setLoading(true)
        try {
            const res = await fetch("/api/marketplace/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    bookingId,
                    rating,
                    comment
                })
            })

            if (!res.ok) {
                const err = await res.text()
                if (res.status === 409) throw new Error("Ya has reseñado este servicio")
                throw new Error(err || "Error al enviar reseña")
            }

            showToast("success", "¡Gracias por tu opinión!")
            onSuccess()
            onClose()
        } catch (error: any) {
            console.error("Review error:", error)
            showToast("error", error.message || "No se pudo enviar la reseña")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-charcoal border-white/10 text-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-serif text-2xl text-gold">Calificar Servicio</DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Comparte tu experiencia con <span className="text-white font-bold">{serviceTitle}</span>.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    <div className="flex flex-col items-center gap-2">
                        <Label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Tu Calificación</Label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className="focus:outline-none transition-transform hover:scale-110"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                >
                                    <Star
                                        className={cn(
                                            "w-8 h-8 transition-colors",
                                            (hoverRating || rating) >= star ? "fill-gold text-gold" : "text-gray-600"
                                        )}
                                    />
                                </button>
                            ))}
                        </div>
                        <span className="text-sm font-bold text-gold h-5">
                            {rating > 0 ? ["Malo", "Regular", "Bueno", "Muy Bueno", "Excelente"][rating - 1] : ""}
                        </span>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="comment" className="text-xs uppercase tracking-widest text-gray-500 font-bold">Tu Comentario (Opcional)</Label>
                        <Textarea
                            id="comment"
                            placeholder="¿Qué fue lo que más te gustó? ¿Qué podría mejorar?"
                            className="bg-secondary/20 border-white/10 text-white h-32 focus:border-gold placeholder:text-gray-600 resize-none"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white">Cancelar</Button>
                    <Button variant="gold" onClick={handleSubmit} disabled={loading} className="font-bold w-full sm:w-auto">
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Enviar Reseña
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
