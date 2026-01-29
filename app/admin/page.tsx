"use client"

import { useState, useEffect } from "react"
import {
    LayoutDashboard,
    BrainCircuit,
    Calendar,
    Users,
    Settings,
    HelpCircle,
    Bot,
    MoreHorizontal,
    Wifi,
    CheckCircle2,
    ShieldAlert,
    Search,
    Bell,
    Activity,
    Lock,
    Eye,
    ChevronRight,
    Zap,
    AlertTriangle,
    RefreshCw
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"

export default function AdminDashboard() {
    const [currentTime, setCurrentTime] = useState("")

    useEffect(() => {
        const update = () => {
            const now = new Date()
            setCurrentTime(now.toLocaleString('en-US', {
                month: 'short', day: '2-digit', year: 'numeric',
                hour: '2-digit', minute: '2-digit', second: '2-digit',
                hour12: false, timeZoneName: 'short'
            }).replace(',', ' |'))
        }
        update()
        const timer = setInterval(update, 1000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="flex min-h-screen bg-[#09090b] text-white font-sans selection:bg-gold/30">
            {/* --- SIDEBAR --- */}
            <aside className="w-[280px] bg-[#0d0d10] border-r border-white/5 flex flex-col fixed h-full z-50">
                <div className="p-8 pb-12">
                    <div className="flex items-center gap-3 select-none">
                        <div className="w-10 h-10 bg-gradient-to-br from-gold to-[#800020] rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(197,160,89,0.3)]">
                            <Bot className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-serif font-black text-lg tracking-[0.1em] text-luxury">TANGO</span>
                            <span className="font-serif font-light text-[9px] tracking-[0.4em] text-white/40 pl-0.5 mt-0.5">BUDDY</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 space-y-1 px-4">
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
                    <SidebarItem icon={<BrainCircuit size={20} />} label="Intelligence" />
                    <SidebarItem icon={<Calendar size={20} />} label="Events" badge="3" />
                    <SidebarItem icon={<Bot size={20} />} label="Clawdbot Scans" />
                    <SidebarItem icon={<Users size={20} />} label="Users" />
                    <SidebarItem icon={<Settings size={20} />} label="Settings" />
                    <SidebarItem icon={<HelpCircle size={20} />} label="Support" />
                </nav>

                <div className="p-6 border-t border-white/5">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-10 h-10 rounded-full border border-gold/30 p-1 bg-white/5 overflow-hidden">
                            <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin - Tango Buddy" width={40} height={40} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate">Admin</p>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">System Staff</p>
                        </div>
                        <ChevronRight size={14} className="text-gray-600" />
                    </div>
                </div>
            </aside>

            {/* --- MAIN CONTENT --- */}
            <main className="flex-1 ml-[280px] p-10 pb-20">
                {/* Header Area */}
                <header className="flex items-center justify-between mb-12">
                    <h1 className="text-4xl font-serif text-white tracking-tight">Dashboard</h1>
                    <div className="flex items-center gap-8">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-gold transition-colors" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-white/5 border border-white/10 rounded-xl h-11 pl-10 pr-4 text-sm w-72 focus:outline-none focus:ring-1 ring-gold/40 transition-all font-medium"
                            />
                        </div>
                        <div className="flex items-center gap-4 text-[11px] font-mono text-gray-400 bg-[#151518] px-5 py-2.5 rounded-xl border border-white/5 shadow-2xl">
                            <Bell size={14} className="text-threat-red" />
                            {currentTime}
                        </div>
                    </div>
                </header>

                {/* Clawdbot Scan Results Section */}
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1 h-4 bg-gold rounded-full" />
                            <h2 className="text-sm font-black uppercase tracking-[0.25em] text-white/50">Clawdbot Scan Results</h2>
                        </div>
                        <MoreHorizontal size={20} className="text-gray-600 cursor-pointer hover:text-white transition-colors" />
                    </div>

                    <div className="grid grid-cols-12 gap-8">
                        {/* High Risk Profile Card */}
                        <div className="col-span-4 hud-card threat-red-glow p-8 radial-glow-red flex flex-col">
                            <div className="scanline" />
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-2 text-threat-red">
                                    <AlertTriangle size={14} fill="currentColor" fillOpacity={0.2} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">High Risk Profile</span>
                                </div>
                                <MoreHorizontal size={14} className="text-gray-700" />
                            </div>

                            <div className="flex-1 flex flex-col items-center justify-center mb-10">
                                <div className="relative w-44 h-44 flex items-center justify-center">
                                    <svg className="w-full h-full -rotate-90">
                                        <circle cx="88" cy="88" r="78" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-white/5" />
                                        <circle
                                            cx="88"
                                            cy="88"
                                            r="78"
                                            stroke="currentColor"
                                            strokeWidth="10"
                                            fill="transparent"
                                            strokeDasharray="490"
                                            strokeDashoffset="49"
                                            strokeLinecap="round"
                                            className="text-threat-red glow-red"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-5xl font-black tracking-tighter">90%</span>
                                        <span className="text-[9px] font-bold text-threat-red/80 uppercase tracking-widest mt-1">Risk Score</span>
                                    </div>
                                    <div className="absolute top-1/2 -right-12 translate-y-[-50%] group">
                                        <div className="w-16 h-16 rounded-full border-2 border-threat-red p-1 bg-[#111114] shadow-[0_0_20px_rgba(255,59,48,0.3)] transition-transform group-hover:scale-110 overflow-hidden">
                                            <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Target1" alt="Target - Tango Buddy" width={64} height={64} className="bg-white/5" />
                                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-threat-red rounded-full flex items-center justify-center border-2 border-[#09090b] z-10">
                                                <Zap size={12} className="text-white fill-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 mb-10">
                                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">User ID:</span>
                                    <span className="text-sm font-mono font-black text-white/90">TB-8021X</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Status:</span>
                                    <span className="text-sm font-black text-gold uppercase tracking-tighter">Suspicious Activity</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Threat Level:</span>
                                    <span className="text-sm font-black text-threat-red uppercase tracking-[0.1em]">Critical</span>
                                </div>
                            </div>

                            <div className="h-20 flex items-end gap-1.5 mb-10 opacity-40 px-2 overflow-hidden">
                                {[3, 5, 4, 7, 5, 8, 9, 7, 6, 8, 10, 7, 5, 4, 6].map((h, i) => (
                                    <div key={i} className="flex-1 bg-threat-red rounded-t-sm transition-all duration-700" style={{ height: `${h * 10}%` } as React.CSSProperties} />
                                ))}
                            </div>

                            <Button className="w-full bg-threat-red/10 border border-threat-red/30 hover:bg-threat-red hover:text-white text-threat-red text-[11px] font-black uppercase tracking-[0.25em] h-14 transition-all rounded-xl active:scale-95">
                                BLOCK USER
                            </Button>
                        </div>

                        {/* Mid Section Grid */}
                        <div className="col-span-8 grid grid-cols-2 gap-8">
                            {/* Analytics Mini Cards */}
                            <GridCard title="Intelligence Card" val="60%" sub="RFX SCORE" icon={<Activity size={12} />} color="#c5a059" chart="line" />
                            <GridCard title="Clawdbot Cards" val="30%" sub="RISK SCORE" icon={<AlertTriangle size={12} />} color="#ff3b30" chart="bars" />
                            <GridCard title="Intelligence Cards" val="Target" sub="DISTRIBUTION" icon={<Bot size={12} />} color="#c5a059" chart="radar" />
                            <GridCard title="Clawdbot Status" val="ACTIVE" sub="85% EFFICIENCY" icon={<Wifi size={12} />} color="#22c55e" chart="wave" />

                            {/* Threat Evolution Grid (Two Columns expanded) */}
                            <div className="hud-card p-8 col-span-1 border-t-2 border-t-threat-red/20 shadow-xl">
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Top Threats Detected</span>
                                    <MoreHorizontal size={16} className="text-gray-600" />
                                </div>
                                <div className="h-44 flex items-end gap-3 px-2">
                                    {[5, 7, 10, 8, 6].map((h, i) => (
                                        <div key={i} className="flex-1 relative group flex flex-col items-center">
                                            <div className="w-full bg-threat-red/5 rounded-t-sm h-full absolute bottom-0" />
                                            <div className="w-full bg-threat-red/40 rounded-t-sm transition-all duration-500 group-hover:bg-threat-red/80 group-hover:h-full relative overflow-hidden" style={{ height: `${h * 10}%` } as React.CSSProperties}>
                                                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10" />
                                            </div>
                                            <span className="absolute -bottom-8 text-[9px] font-black text-gray-700">{i + 1}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="hud-card p-8 col-span-1 border-t-2 border-t-gold/20 shadow-xl">
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Threat Distribution</span>
                                    <MoreHorizontal size={16} className="text-gray-600" />
                                </div>
                                <div className="h-44 flex items-center justify-center">
                                    <div className="relative w-36 h-36 flex items-center justify-center opacity-40 group cursor-crosshair">
                                        <div className="absolute inset-0 border border-white/5 rounded-full scale-100 group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 border border-white/5 rounded-full scale-75 group-hover:scale-90 transition-transform duration-700" />
                                        <div className="absolute inset-0 border border-white/5 rotate-45" />
                                        <div className="absolute inset-0 border border-white/5 -rotate-45" />
                                        <svg className="w-full h-full text-gold/40 glow-gold scale-90 group-hover:scale-100 transition-transform duration-500">
                                            <polygon points="72,20 120,72 72,124 24,72" fill="currentColor" fillOpacity={0.2} stroke="currentColor" strokeWidth="1" />
                                            <circle cx="72" cy="72" r="2" fill="white" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recently Ingested Events Section */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1 h-4 bg-burgundy rounded-full" />
                            <h2 className="text-sm font-black uppercase tracking-[0.25em] text-white/50">Recently Ingested Events</h2>
                        </div>
                        <MoreHorizontal size={20} className="text-gray-600 cursor-pointer hover:text-white transition-colors" />
                    </div>

                    <div className="space-y-4">
                        <EventHUDRow id="EVT-BER-001" location="Berlin, Germany" time="14:25 UTC" type="Data Anomaly" active />
                        <EventHUDRow id="EVT-BA-002" location="Buenos Aires, Argentina" time="14:18 UTC" type="Access Request" />
                        <EventHUDRow id="EVT-NY-003" location="New York, USA" time="14:10 UTC" type="System Update" />
                        <EventHUDRow id="EVT-PAR-004" location="Paris, France" time="13:55 UTC" type="User Login" active />
                    </div>
                </section>
            </main>
        </div>
    )
}

function SidebarItem({ icon, label, active = false, badge }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
    return (
        <div className={cn(
            "sidebar-link group cursor-pointer h-14 transition-all duration-300",
            active && "active"
        )}>
            <span className={cn(
                "transition-all duration-500",
                active ? "text-gold glow-gold scale-110" : "text-gray-600 group-hover:text-white"
            )}>
                {icon}
            </span>
            <span className={cn(
                "text-[13px] font-black tracking-[0.1em] uppercase flex-1 transition-all",
                active ? "text-white" : "text-gray-500 group-hover:text-gray-300"
            )}>{label}</span>
            {badge && (
                <span className="bg-threat-red text-white text-[9px] font-black px-2 py-0.5 rounded shadow-[0_0_15px_rgba(255,59,48,0.5)]">
                    {badge}
                </span>
            )}
        </div>
    )
}

function GridCard({ title, val, sub, icon, color, chart }: { title: string, val: string, sub: string, icon: React.ReactNode, color: string, chart: string }) {
    return (
        <div className="hud-card p-6 group hover:translate-y-[-4px] transition-all">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-gold/30 transition-colors">
                        <span className="text-gold opacity-60 group-hover:opacity-100 group-hover:glow-gold">{icon}</span>
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-500 group-hover:text-gray-300 transition-colors">{title}</span>
                </div>
                <MoreHorizontal size={14} className="text-gray-700" />
            </div>

            <div className="flex items-end justify-between">
                <div className="z-10">
                    <h4 className="text-3xl font-black text-white group-hover:text-luxury transition-all tabular-nums">{val}</h4>
                    <p className="text-[10px] font-black text-gray-600 uppercase mt-1.5 tracking-[0.1em]">{sub}</p>
                </div>
                <div className="w-28 h-14 flex items-end gap-1 px-1 overflow-hidden opacity-20 group-hover:opacity-60 transition-all">
                    {chart === "bars" && [3, 6, 4, 8, 5, 9, 6].map((h, i) => (
                        <div key={i} className="flex-1 rounded-sm" style={{ height: `${h * 10}%`, backgroundColor: color } as React.CSSProperties} />
                    ))}
                    {chart === "line" && (
                        <svg className="w-full h-full group-hover:scale-110 transition-transform" viewBox="0 0 100 50">
                            <path d="M0,45 Q20,5 40,35 T80,25 T100,10" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    )}
                    {chart === "radar" && [1, 2, 3].map(i => <div key={i} className="w-8 h-8 border border-gold/20 rotate-45 absolute bottom-0 right-4 group-hover:rotate-[225deg] transition-transform duration-1000" />)}
                    {chart === "wave" && (
                        <svg className="w-full h-full" viewBox="0 0 100 50">
                            <path d="M0,25 C20,25 20,5 40,5 C60,5 60,45 80,45 C100,45 100,25 120,25" fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 2" />
                        </svg>
                    )}
                </div>
            </div>
        </div>
    )
}

function EventHUDRow({ id, location, time, type, active = false }: { id: string, location: string, time: string, type: string, active?: boolean }) {
    return (
        <div className="flex items-center gap-6 bg-[#111114]/80 border border-white/5 hover:bg-[#151518] hover:border-gold/10 p-5 rounded-2xl transition-all group relative overflow-hidden">
            {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold glow-gold" />}

            <div className="w-40">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-1">Event ID</p>
                <p className="text-xs font-mono font-black text-white/80 group-hover:text-gold transition-colors">{id}</p>
            </div>

            <div className="flex-1">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-1">Location</p>
                <p className="text-sm font-black text-white/90">{location}</p>
            </div>

            <div className="w-36">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-1">Time</p>
                <p className="text-sm font-black text-white/90">{time}</p>
            </div>

            <div className="w-44">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-1">Type</p>
                <div className="flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full", active ? "bg-gold" : "bg-gray-700")} />
                    <p className="text-sm font-black text-white/90">{type}</p>
                </div>
            </div>

            <div className="flex items-center gap-6 border-l border-white/10 pl-10">
                <span className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-500 group-hover:text-white transition-colors">Approve</span>
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "w-12 h-6 rounded-full relative transition-all duration-500 cursor-pointer border",
                        active ? "bg-gold/20 border-gold/40" : "bg-white/5 border-white/10"
                    )}>
                        <div className={cn(
                            "w-4 h-4 rounded-full absolute top-0.75 transition-all duration-500 shadow-lg",
                            active ? "right-1 bg-gold glow-gold" : "left-1 bg-gray-600"
                        )} />
                    </div>
                    <div className={cn(
                        "text-[9px] font-black px-2 py-1 rounded-md transition-all",
                        active ? "bg-gold/20 text-gold border border-gold/30" : "bg-white/5 text-gray-600 border border-white/5"
                    )}>
                        {active ? "ON" : "OFF"}
                    </div>
                </div>
            </div>
        </div>
    )
}
