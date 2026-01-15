"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription
} from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Search, ChevronRight, ChevronLeft, Check, MapPin, Youtube, Calendar } from "lucide-react"

const onboardingSchema = z.object({
    iAm: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    lookingFor: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "PRO"]),
    styles: z.array(z.string()).min(1, "Selecciona al menos un estilo."),
    cityId: z.string().min(1, "Selecciona tu ciudad base."),
    bio: z.string().max(300, "Máximo 300 caracteres.").optional(),
    videoLinks: z.string().optional(),
    availability: z.record(z.string(), z.array(z.string())).optional(),
})

const STYLES = [
    { id: "SALON", label: "Tango Salón" },
    { id: "MILONGUERO", label: "Milonguero" },
    { id: "NUEVO", label: "Tango Nuevo" },
    { id: "ESCENARIO", label: "Escenario / Stage" },
    { id: "MIXTO", label: "Mixto / Fusion" },
]

const LEVELS = [
    { id: "BEGINNER", label: "Principiante", desc: "Dando mis primeros pasos." },
    { id: "INTERMEDIATE", label: "Intermedio", desc: "Me defiendo en la milonga." },
    { id: "ADVANCED", label: "Avanzado", desc: "Tengo fluidez y musicalidad." },
    { id: "PRO", label: "Maestro / Pro", desc: "Enseño o trabajo profesionalmente." },
]

const DAYS = [
    { id: "MON", label: "L" },
    { id: "TUE", label: "M" },
    { id: "WED", label: "X" },
    { id: "THU", label: "J" },
    { id: "FRI", label: "V" },
    { id: "SAT", label: "S" },
    { id: "SUN", label: "D" },
]

const TIMES = ["MAÑANA", "TARDE", "NOCHE"]

export function OnboardingForm() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [cityQuery, setCityQuery] = useState("")
    const [cities, setCities] = useState<any[]>([])
    const [selectedCityName, setSelectedCityName] = useState("")

    const form = useForm<z.infer<typeof onboardingSchema>>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            iAm: undefined,
            lookingFor: undefined,
            level: undefined,
            styles: [],
            cityId: "",
            bio: "",
            videoLinks: "",
            availability: {
                "MON": [], "TUE": [], "WED": [], "THU": [], "FRI": [], "SAT": [], "SUN": []
            }
        },
    })

    useEffect(() => {
        if (cityQuery.length < 2) {
            setCities([]);
            return;
        }
        const delayDebounce = setTimeout(async () => {
            const res = await fetch(`/api/cities?q=${cityQuery}`);
            const data = await res.json();
            setCities(data);
        }, 300);
        return () => clearTimeout(delayDebounce);
    }, [cityQuery]);

    async function onSubmit(values: z.infer<typeof onboardingSchema>) {
        setLoading(true)
        setError(null)
        try {
            const res = await fetch("/api/onboarding", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            })

            if (!res.ok) {
                const data = await res.json()
                setError(data.error || "Error al guardar el perfil")
                setLoading(false)
                return
            }

            router.push("/")
            router.refresh()
        } catch (e) {
            setError("Algo salió mal.")
            setLoading(false)
        }
    }

    const nextStep = async () => {
        let fieldsToValidate: any[] = [];
        if (step === 1) fieldsToValidate = ["iAm", "lookingFor"];
        if (step === 2) fieldsToValidate = ["level", "styles"];
        if (step === 3) fieldsToValidate = ["cityId"];

        const result = await form.trigger(fieldsToValidate as any);
        if (result) setStep(step + 1);
    }

    const toggleAvailability = (day: string, time: string) => {
        const current = form.getValues(`availability.${day}`) || [];
        const next = current.includes(time)
            ? current.filter(t => t !== time)
            : [...current, time];
        form.setValue(`availability.${day}`, next);
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-8 px-2 overflow-hidden">
                {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors",
                            step === s ? "border-gold bg-gold text-black" :
                                step > s ? "border-burgundy bg-burgundy text-white" : "border-white/10 text-gray-500"
                        )}>
                            {step > s ? <Check className="w-4 h-4" /> : s}
                        </div>
                        {s < 4 && <div className={cn("w-12 h-[2px] mx-2", step > s ? "bg-burgundy" : "bg-white/10")} />}
                    </div>
                ))}
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    {/* STEP 1: ROLES */}
                    {step === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-serif text-white">¿Cuál es tu rol en la pista?</h2>

                            <FormField
                                control={form.control}
                                name="iAm"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400">Yo soy...</FormLabel>
                                        <div className="grid grid-cols-1 gap-3">
                                            {["LEADER", "FOLLOWER", "BOTH"].map((role) => (
                                                <div
                                                    key={role}
                                                    onClick={() => field.onChange(role)}
                                                    className={cn(
                                                        "p-4 rounded-lg border-2 cursor-pointer transition-all flex justify-between items-center",
                                                        field.value === role ? "border-gold bg-gold/5 text-white" : "border-white/5 bg-secondary/30 text-gray-400 hover:border-white/20"
                                                    )}
                                                >
                                                    <span className="font-medium">
                                                        {role === "LEADER" ? "Leader (Conduzco)" : role === "FOLLOWER" ? "Follower (Sigo)" : "Rol Doble / Ambos"}
                                                    </span>
                                                    {field.value === role && <Check className="w-4 h-4 text-gold" />}
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="lookingFor"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400">Busco practicar con...</FormLabel>
                                        <div className="grid grid-cols-1 gap-3">
                                            {["FOLLOWER", "LEADER", "BOTH"].map((role) => (
                                                <div
                                                    key={role}
                                                    onClick={() => field.onChange(role)}
                                                    className={cn(
                                                        "p-4 rounded-lg border-2 cursor-pointer transition-all flex justify-between items-center",
                                                        field.value === role ? "border-burgundy bg-burgundy/5 text-white" : "border-white/5 bg-secondary/30 text-gray-400 hover:border-white/20"
                                                    )}
                                                >
                                                    <span className="font-medium">
                                                        {role === "FOLLOWER" ? "Followers" : role === "LEADER" ? "Leaders" : "Cualquier Rol"}
                                                    </span>
                                                    {field.value === role && <Check className="w-4 h-4 text-burgundy" />}
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    )}

                    {/* STEP 2: TÉCNICA */}
                    {step === 2 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-serif text-white">Hablemos de tu tango</h2>

                            <FormField
                                control={form.control}
                                name="level"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400">Nivel de experiencia</FormLabel>
                                        <div className="grid grid-cols-1 gap-3">
                                            {LEVELS.map((lvl) => (
                                                <div
                                                    key={lvl.id}
                                                    onClick={() => field.onChange(lvl.id)}
                                                    className={cn(
                                                        "p-4 rounded-lg border-2 cursor-pointer transition-all",
                                                        field.value === lvl.id ? "border-gold bg-gold/5" : "border-white/5 bg-secondary/30 hover:border-white/20"
                                                    )}
                                                >
                                                    <div className="font-medium text-white">{lvl.label}</div>
                                                    <div className="text-xs text-gray-500">{lvl.desc}</div>
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="styles"
                                render={() => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400">Estilos que bailas (uno o más)</FormLabel>
                                        <div className="flex flex-wrap gap-2">
                                            {STYLES.map((style) => (
                                                <FormField
                                                    key={style.id}
                                                    control={form.control}
                                                    name="styles"
                                                    render={({ field }) => (
                                                        <div
                                                            onClick={() => {
                                                                const newVal = field.value.includes(style.id)
                                                                    ? field.value.filter(v => v !== style.id)
                                                                    : [...field.value, style.id];
                                                                field.onChange(newVal);
                                                            }}
                                                            className={cn(
                                                                "px-4 py-2 rounded-full border cursor-pointer transition-all text-sm",
                                                                field.value.includes(style.id) ? "bg-burgundy border-burgundy text-white" : "bg-transparent border-white/20 text-gray-400"
                                                            )}
                                                        >
                                                            {style.label}
                                                        </div>
                                                    )}
                                                />
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    )}

                    {/* STEP 3: UBICACIÓN, BIO & SHOWCASE */}
                    {step === 3 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-serif text-white">Tu base y presentación</h2>

                            <FormField
                                control={form.control}
                                name="cityId"
                                render={({ field }) => (
                                    <FormItem className="relative">
                                        <FormLabel className="text-gray-400 font-serif mb-2 flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-gold" /> ¿Dónde estás basado?
                                        </FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                                <Input
                                                    placeholder="Busca tu ciudad..."
                                                    className="pl-10 bg-secondary/30 border-white/10 text-white h-12"
                                                    value={selectedCityName || cityQuery}
                                                    onChange={(e) => {
                                                        setCityQuery(e.target.value);
                                                        setSelectedCityName("");
                                                        field.onChange("");
                                                    }}
                                                />
                                            </div>
                                        </FormControl>

                                        {cities.length > 0 && !selectedCityName && (
                                            <div className="absolute z-50 w-full mt-1 bg-secondary border border-white/10 rounded-md shadow-xl max-h-48 overflow-auto">
                                                {cities.map((city) => (
                                                    <div
                                                        key={city.id}
                                                        className="px-4 py-3 hover:bg-white/5 cursor-pointer text-sm text-gray-200 border-b border-white/5 last:border-0"
                                                        onClick={() => {
                                                            field.onChange(city.id);
                                                            setSelectedCityName(`${city.name}, ${city.country.name}`);
                                                            setCities([]);
                                                        }}
                                                    >
                                                        {city.name}, <span className="text-gray-500">{city.country.name}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="bio"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-400">Bio corta (Opcional)</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Cuéntanos un poco sobre tu camino en el tango..."
                                                className="resize-none bg-secondary/30 border-white/10 text-white h-24"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="videoLinks"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-400 flex items-center gap-2">
                                            <Youtube className="w-4 h-4 text-burgundy" /> Showcase: Tus Videos
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enlaces de YouTube/Instagram (separados por coma)"
                                                className="bg-secondary/30 border-white/10 text-white h-12"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormDescription className="text-[10px] text-gray-600">
                                            Pega los enlaces para mostrar cómo bailas en tu perfil.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    )}

                    {/* STEP 4: DISPONIBILIDAD */}
                    {step === 4 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <div className="space-y-2">
                                <h2 className="text-xl font-serif text-white">¿Cuándo puedes bailar?</h2>
                                <p className="text-xs text-gray-500">Ayuda a otros a saber cuándo estás libre para una tanda o práctica.</p>
                            </div>

                            <div className="space-y-6">
                                {DAYS.map((day) => (
                                    <div key={day.id} className="flex flex-col gap-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center text-xs font-bold text-gold border border-gold/20">
                                                {day.label}
                                            </div>
                                            <span className="text-sm font-medium text-gray-400">
                                                {day.id === "MON" && "Lunes"}
                                                {day.id === "TUE" && "Martes"}
                                                {day.id === "WED" && "Miércoles"}
                                                {day.id === "THU" && "Jueves"}
                                                {day.id === "FRI" && "Viernes"}
                                                {day.id === "SAT" && "Sábado"}
                                                {day.id === "SUN" && "Domingo"}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-2">
                                            {TIMES.map((time) => (
                                                <button
                                                    key={time}
                                                    type="button"
                                                    onClick={() => toggleAvailability(day.id, time)}
                                                    className={cn(
                                                        "py-2 px-3 rounded-lg border text-[10px] font-bold tracking-tight transition-all",
                                                        (form.watch(`availability.${day.id}`) || []).includes(time)
                                                            ? "bg-burgundy border-burgundy text-white shadow-lg shadow-burgundy/10"
                                                            : "bg-secondary/20 border-white/5 text-gray-600 hover:border-white/10"
                                                    )}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {error && <div className="text-destructive text-sm font-medium text-center">{error}</div>}

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 pt-4">
                        {step > 1 && (
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1 border-white/10 hover:bg-white/5 text-gray-300"
                                onClick={() => setStep(step - 1)}
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" /> Atrás
                            </Button>
                        )}

                        <Button
                            type={step === 4 ? "submit" : "button"}
                            variant="gold"
                            className="flex-[2] py-6 font-bold shadow-xl shadow-gold/5"
                            onClick={step < 4 ? nextStep : undefined}
                            disabled={loading}
                        >
                            {step === 4 ? (loading ? "Guardando..." : "Finalizar y Entrar a la Pista") : (
                                <>Siguiente <ChevronRight className="w-4 h-4 ml-2" /></>
                            )}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
