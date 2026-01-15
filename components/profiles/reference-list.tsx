"use client"

import { useState, useEffect } from "react"
import { Star, MessageSquare, Quote, User, PlusCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"

interface Reference {
    id: string
    content: string
    rating: number | null
    tags: string
    createdAt: string
    fromProfile: {
        user: {
            name: true
            image: string | null
        }
    }
}

export function ReferenceList({ targetUserId, targetUserName }: { targetUserId: string, targetUserName: string }) {
    const [references, setReferences] = useState<Reference[]>([])
    const [loading, setLoading] = useState(true)

    const fetchReferences = async () => {
        try {
            const res = await fetch(`/api/profiles/${targetUserId}/references`)
            if (res.ok) {
                const data = await res.json()
                setReferences(data)
            }
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchReferences()
    }, [targetUserId])

    if (loading) return <Loader2 className="w-6 h-6 animate-spin text-gold mx-auto" />

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between px-1">
                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-600 font-bold">
                    Referencias ({references.length})
                </h3>
                <WriteReferenceDialog targetUserId={targetUserId} targetUserName={targetUserName} onSuccess={fetchReferences} />
            </div>

            {references.length === 0 ? (
                <div className="bg-secondary/10 p-8 rounded-2xl border border-dashed border-white/5 text-center">
                    <Quote className="w-8 h-8 text-gray-800 mx-auto mb-3" />
                    <p className="text-sm text-gray-500">Aún no hay referencias para este perfil.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {references.map((ref) => (
                        <Card key={ref.id} className="bg-secondary/20 border-white/5 overflow-hidden">
                            <CardContent className="p-4">
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden border border-white/5">
                                        {ref.fromProfile.user.image ? (
                                            <img src={ref.fromProfile.user.image} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-700">
                                                <User className="w-5 h-5" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-white">{ref.fromProfile.user.name}</p>
                                            <p className="text-[10px] text-gray-600">
                                                {formatDistanceToNow(new Date(ref.createdAt), { addSuffix: true, locale: es })}
                                            </p>
                                        </div>
                                        {ref.rating !== null && ref.rating > 0 && (
                                            <div className="flex gap-0.5 mt-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className={cn("w-2.5 h-2.5", i < (ref.rating ?? 0) ? "text-gold fill-gold" : "text-gray-700")} />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-300 italic line-clamp-3">"{ref.content}"</p>
                                {ref.tags && (
                                    <div className="flex flex-wrap gap-1 mt-3">
                                        {ref.tags.split(",").map(tag => (
                                            <Badge key={tag} variant="outline" className="text-[9px] py-0 px-2 h-4 border-white/5 text-gray-500 uppercase tracking-tighter">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

function WriteReferenceDialog({ targetUserId, targetUserName, onSuccess }: { targetUserId: string, targetUserName: string, onSuccess: () => void }) {
    const [open, setOpen] = useState(false)
    const [content, setContent] = useState("")
    const [rating, setRating] = useState(5)
    const [tags, setTags] = useState<string[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const RECOMMENDED_TAGS = ["Abrazo", "Musicalidad", "Conducción", "Respuesta", "Elegancia", "Flow"]

    const handleSubmit = async () => {
        if (content.length < 10) {
            setError("La referencia debe ser más detallada.")
            return
        }
        setLoading(true)
        setError(null)
        try {
            const res = await fetch(`/api/profiles/${targetUserId}/references`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content, rating, tags })
            })
            if (res.ok) {
                setOpen(false)
                setContent("")
                setTags([])
                onSuccess()
            } else {
                const data = await res.json()
                setError(data.error || "Error al enviar la referencia")
            }
        } catch (err) {
            setError("Algo salió mal.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-[10px] text-gold h-7 gap-1">
                    <PlusCircle className="w-3 h-3" /> Recomendar
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-charcoal border-white/10 text-white max-w-sm">
                <DialogHeader>
                    <DialogTitle className="font-serif text-xl">Recomendar a {targetUserName}</DialogTitle>
                    <DialogDescription className="text-gray-500 text-xs text-balance">
                        Comparte tu experiencia bailando con esta persona. Sé honesto y respetuoso.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 pt-4">
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Puntuación</p>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className={cn("w-6 h-6 cursor-pointer transition-all", star <= rating ? "text-gold fill-gold scale-110" : "text-gray-700 hover:text-gray-500")}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Tu comentario</p>
                        <Textarea
                            placeholder="¿Qué destacarías de su baile?"
                            className="bg-secondary/30 border-white/10 text-sm h-32 resize-none"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <p className="text-[10px] text-right text-gray-600">{content.length}/500</p>
                    </div>

                    <div className="space-y-2">
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Lo mejor de su tanda</p>
                        <div className="flex flex-wrap gap-2">
                            {RECOMMENDED_TAGS.map(tag => (
                                <Badge
                                    key={tag}
                                    onClick={() => setTags(t => t.includes(tag) ? t.filter(x => x !== tag) : [...t, tag])}
                                    variant={tags.includes(tag) ? "gold" : "outline"}
                                    className="cursor-pointer transition-all border-white/5"
                                >
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {error && <p className="text-destructive text-xs text-center">{error}</p>}

                    <Button
                        variant="gold"
                        className="w-full h-12 font-bold"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? "Enviando..." : "Publicar Referencia"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
