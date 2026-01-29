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
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Search, ChevronRight, ChevronLeft, Check, MapPin, Sparkles } from "lucide-react"

const onboardingSchema = z.object({
    iAm: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    lookingFor: z.enum(["LEADER", "FOLLOWER", "BOTH"]),
    level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "PRO"]),
    experienceYears: z.string().min(1, "Selecciona tu experiencia."),
    styles: z.array(z.string()).min(1, "Selecciona al menos un estilo."),
    danceGoals: z.array(z.string()).min(1, "Selecciona al menos un objetivo."),
    availability: z.record(z.string(), z.array(z.string())).optional(),
    cityId: z.string().min(1, "Selecciona tu ciudad base."),
    travelScope: z.array(z.string()).min(1, "Selecciona tu alcance de movilidad."),
    noDatingAgreed: z.boolean().refine(val => val === true, "Debes aceptar para continuar."),
})

const STYLES = [
    { id: "SALON", label: "Salón" },
    { id: "MILONGUERO", label: "Milonguero" },
    { id: "NUEVO", label: "Nuevo" },
    { id: "ESCENARIO", label: "Escenario" },
    { id: "MIXTO", label: "Mixto" },
]

const LEVELS = [
    { id: "BEGINNER", label: "Principiante" },
    { id: "INTERMEDIATE", label: "Intermedio" },
    { id: "ADVANCED", label: "Avanzado" },
    { id: "PRO", label: "Pro" },
]

const EXPERIENCE_RANGES = [
    { id: "LT1", label: "<1 año" },
    { id: "1_3", label: "1-3" },
    { id: "3_5", label: "3-5" },
    { id: "GT5", label: "5+" },
]

const GOALS = [
    { id: "TRAIN", label: "Entrenar" },
    { id: "CLASSES", label: "Clases" },
    { id: "PRACTICE", label: "Práctica" },
    { id: "MILONGA", label: "Milonga" },
    { id: "FESTIVAL", label: "Festival/Maratón" },
    { id: "STAGE", label: "Escenario" },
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

const TIMES = ["Mañana", "Tarde", "Noche"]

const TRAVEL_SCOPE = [
    { id: "LOCAL", label: "Local" },
    { id: "NATIONAL", label: "Nacional" },
    { id: "INTERNATIONAL", label: "Internacional" },
]

export function OnboardingForm() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [cityQuery, setCityQuery] = useState("")
    const [cities, setCities] = useState<{ id: string, name: string, country: { name: string } }[]>([])
    const [selectedCityName, setSelectedCityName] = useState("")

    const form = useForm<z.infer<typeof onboardingSchema>>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            iAm: undefined,
            lookingFor: undefined,
            level: undefined,
            experienceYears: "",
            styles: [],
            danceGoals: [],
            cityId: "",
            travelScope: [],
            noDatingAgreed: true, // Auto-agree since it's in signup now, or confirm here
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
        if (step < 7) {
            setStep(7);
            return;
        }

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
        } catch (error) {
            console.error(error)
            setError("Algo salió mal.")
            setLoading(false)
        }
    }

    const nextStep = async () => {
        let fieldsToValidate: (keyof z.infer<typeof onboardingSchema>)[] = [];
        if (step === 1) fieldsToValidate = ["iAm", "lookingFor"];
        if (step === 2) fieldsToValidate = ["experienceYears", "level"];
        if (step === 3) fieldsToValidate = ["styles"];
        if (step === 4) fieldsToValidate = ["danceGoals"];
        if (step === 5) fieldsToValidate = ["availability"];
        if (step === 6) fieldsToValidate = ["cityId", "travelScope"];

        const result = await form.trigger(fieldsToValidate);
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
        <div className="max-w-md mx-auto">
            {step < 7 && (
                <div className="flex justify-center gap-2 mb-12">
                    {[1, 2, 3, 4, 5, 6].map((s) => (
                        <div
                            key={s}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-500",
                                step === s ? "w-8 bg-gold" :
                                    step > s ? "w-4 bg-burgundy/60" : "w-4 bg-white/10"
                            )}
                        />
                    ))}
                </div>
            )}

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    {/* STEP 1: ROL */}
                    {step === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-serif text-white">¿Cómo bailas hoy?</h2>
                                <p className="text-gray-400 text-sm">Matching basado en compatibilidad de baile.</p>
                            </div>

                            <FormField
                                control={form.control}
                                name="iAm"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-sm uppercase tracking-widest text-gray-500 font-bold">Soy:</FormLabel>
                                        <div className="grid grid-cols-3 gap-3">
                                            {["LEADER", "FOLLOWER", "BOTH"].map((role) => (
                                                <div
                                                    key={role}
                                                    onClick={() => field.onChange(role)}
                                                    className={cn(
                                                        "p-3 rounded-lg border-2 cursor-pointer transition-all text-center text-sm font-medium",
                                                        field.value === role ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-400 hover:border-white/10"
                                                    )}
                                                >
                                                    {role === "LEADER" ? "Líder" : role === "FOLLOWER" ? "Seguidor" : "Ambos"}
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
                                        <FormLabel className="text-sm uppercase tracking-widest text-gray-500 font-bold">Busco:</FormLabel>
                                        <div className="grid grid-cols-3 gap-3">
                                            {["FOLLOWER", "LEADER", "BOTH"].map((role) => (
                                                <div
                                                    key={role}
                                                    onClick={() => field.onChange(role)}
                                                    className={cn(
                                                        "p-3 rounded-lg border-2 cursor-pointer transition-all text-center text-sm font-medium",
                                                        field.value === role ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-400 hover:border-white/10"
                                                    )}
                                                >
                                                    {role === "FOLLOWER" ? "Seguidor" : role === "LEADER" ? "Líder" : "Ambos"}
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    )}

                    {/* STEP 2: NIVEL + EXPERIENCIA */}
                    {step === 2 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-2xl font-serif text-white">Experiencia y nivel</h2>

                            <FormField
                                control={form.control}
                                name="experienceYears"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400">¿Cuánto tiempo llevas bailando?</FormLabel>
                                        <div className="grid grid-cols-4 gap-2">
                                            {EXPERIENCE_RANGES.map((range) => (
                                                <div
                                                    key={range.id}
                                                    onClick={() => field.onChange(range.id)}
                                                    className={cn(
                                                        "p-3 rounded-lg border-2 cursor-pointer transition-all text-center text-xs font-bold",
                                                        field.value === range.id ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-500 hover:border-white/10"
                                                    )}
                                                >
                                                    {range.label}
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="level"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400">Nivel (orientativo):</FormLabel>
                                        <div className="grid grid-cols-2 gap-3">
                                            {LEVELS.map((lvl) => (
                                                <div
                                                    key={lvl.id}
                                                    onClick={() => field.onChange(lvl.id)}
                                                    className={cn(
                                                        "p-4 rounded-lg border-2 cursor-pointer transition-all text-center font-medium",
                                                        field.value === lvl.id ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-400 hover:border-white/10"
                                                    )}
                                                >
                                                    {lvl.label}
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    )}

                    {/* STEP 3: ESTILOS */}
                    {step === 3 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-serif text-white">¿Qué estilos disfrutas?</h2>
                                <p className="text-gray-400 text-sm">(Puedes elegir más de uno.)</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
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
                                                    "p-4 rounded-xl border-2 cursor-pointer transition-all text-center font-medium",
                                                    field.value.includes(style.id) ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-400"
                                                )}
                                            >
                                                {style.label}
                                            </div>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* STEP 4: OBJETIVOS */}
                    {step === 4 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-2xl font-serif text-white">¿Para qué quieres usar TangoBuddy?</h2>

                            <div className="grid grid-cols-1 gap-3">
                                {GOALS.map((goal) => (
                                    <FormField
                                        key={goal.id}
                                        control={form.control}
                                        name="danceGoals"
                                        render={({ field }) => (
                                            <div
                                                onClick={() => {
                                                    const newVal = field.value.includes(goal.id)
                                                        ? field.value.filter(v => v !== goal.id)
                                                        : [...field.value, goal.id];
                                                    field.onChange(newVal);
                                                }}
                                                className={cn(
                                                    "p-4 rounded-xl border-2 cursor-pointer transition-all flex justify-between items-center font-medium",
                                                    field.value.includes(goal.id) ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-400"
                                                )}
                                            >
                                                <span>{goal.label}</span>
                                                {field.value.includes(goal.id) && <Check className="w-5 h-5 text-gold" />}
                                            </div>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* STEP 5: DISPONIBILIDAD */}
                    {step === 5 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-serif text-white">¿Cuándo sueles bailar?</h2>
                                <p className="text-gray-400 text-sm">Días y horarios (para que el matching sea real).</p>
                            </div>

                            <div className="space-y-4">
                                {DAYS.map((day) => (
                                    <div key={day.id} className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full border-2 border-gold/30 flex items-center justify-center text-xs font-bold text-gold">
                                            {day.label}
                                        </div>
                                        <div className="flex gap-2 flex-1">
                                            {TIMES.map((time) => (
                                                <div
                                                    key={time}
                                                    onClick={() => toggleAvailability(day.id, time)}
                                                    className={cn(
                                                        "py-2 px-1 flex-1 text-center rounded-lg border text-[10px] font-bold uppercase transition-all cursor-pointer",
                                                        (form.watch(`availability.${day.id}`) || []).includes(time)
                                                            ? "bg-gold border-gold text-black"
                                                            : "bg-secondary/30 border-white/5 text-gray-600"
                                                    )}
                                                >
                                                    {time}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* STEP 6: MOVILIDAD */}
                    {step === 6 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-2xl font-serif text-white">¿Viajarías por tango?</h2>

                            {/* City Base - Added here as it's crucial */}
                            <FormField
                                control={form.control}
                                name="cityId"
                                render={({ field }) => (
                                    <FormItem className="relative">
                                        <FormLabel className="text-gray-400 text-xs uppercase tracking-widest font-bold">Tu ciudad base:</FormLabel>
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
                                            <div className="absolute z-50 w-full mt-1 bg-secondary border border-white/10 rounded-md shadow-2xl max-h-48 overflow-auto">
                                                {cities.map((city) => (
                                                    <div
                                                        key={city.id}
                                                        className="px-4 py-3 hover:bg-gold/10 cursor-pointer text-sm text-gray-200 border-b border-white/5 last:border-0"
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
                                name="travelScope"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className="text-gray-400 text-xs uppercase tracking-widest font-bold">Alcance:</FormLabel>
                                        <div className="flex flex-col gap-2">
                                            {TRAVEL_SCOPE.map((scope) => (
                                                <div
                                                    key={scope.id}
                                                    onClick={() => {
                                                        const current = field.value || [];
                                                        const newVal = current.includes(scope.id)
                                                            ? current.filter(v => v !== scope.id)
                                                            : [...current, scope.id];
                                                        field.onChange(newVal);
                                                    }}
                                                    className={cn(
                                                        "p-4 rounded-xl border-2 cursor-pointer transition-all flex justify-between items-center font-medium",
                                                        (field.value || []).includes(scope.id) ? "border-gold bg-gold/10 text-white" : "border-white/5 bg-secondary/30 text-gray-400"
                                                    )}
                                                >
                                                    {scope.label}
                                                    {(field.value || []).includes(scope.id) && <Check className="w-5 h-5 text-gold" />}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-[10px] text-gray-600 italic">Esto ayuda a encontrar compañeros en tus destinos.</p>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    )}

                    {/* STEP 7: FINAL SUCCESS */}
                    {step === 7 && (
                        <div className="space-y-8 animate-in zoom-in fade-in duration-500 text-center py-12">
                            <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Sparkles className="w-12 h-12 text-gold animate-pulse" />
                            </div>
                            <h2 className="text-4xl font-serif text-white">Listo.</h2>
                            <p className="text-xl text-gray-300">
                                Tu TangoBuddy está a un abrazo de distancia.
                            </p>
                            {error && <p className="text-destructive text-sm">{error}</p>}
                        </div>
                    )}

                    <div className="flex gap-4 pt-8">
                        {step > 1 && step < 7 && (
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setStep(step - 1)}
                                className="flex-1 h-14 text-gray-500 hover:text-white"
                            >
                                <ChevronLeft className="mr-2 w-4 h-4" /> Atrás
                            </Button>
                        )}

                        {step < 6 ? (
                            <Button
                                type="button"
                                variant="gold"
                                onClick={nextStep}
                                className="flex-[2] h-14 text-lg font-serif"
                            >
                                Continuar <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        ) : step === 6 ? (
                            <Button
                                type="submit"
                                variant="gold"
                                disabled={loading}
                                className="flex-[2] h-14 text-lg font-serif"
                            >
                                {loading ? "Guardando..." : "Finalizar Registro"}
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                variant="gold"
                                onClick={() => router.push("/")}
                                className="w-full h-14 text-lg font-serif"
                            >
                                Empezar a conectar
                            </Button>
                        )}
                    </div>
                </form>
            </Form>
        </div>
    )
}
