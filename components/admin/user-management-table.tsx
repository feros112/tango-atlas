"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Users,
    MoreVertical,
    UserX,
    Shield,
    Loader2,
    Search,
    ChevronLeft,
    ChevronRight,
    Mail
} from "lucide-react"

export function UserManagementTable() {
    const [users, setUsers] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        // Mocking user list
        setTimeout(() => {
            setUsers([
                { id: "1", name: "Juan Perez", email: "juan@tango.com", role: "USER", isActive: true, createdAt: "2023-10-01" },
                { id: "2", name: "Maria Garcia", email: "maria@milonga.com", role: "STAFF", isActive: true, createdAt: "2023-09-15" },
                { id: "3", name: "Carlos Rossi", email: "carlos@bad.com", role: "USER", isActive: false, createdAt: "2023-10-10" },
                { id: "4", name: "Elena Tango", email: "elena@dance.com", role: "USER", isActive: true, createdAt: "2023-11-02" },
            ])
            setLoading(false)
        }, 1000)
    }, [])

    const toggleStatus = (id: string, currentStatus: boolean) => {
        alert(`Usuario ${id} ${currentStatus ? 'desactivado' : 'activado'}`)
        setUsers(prev => prev.map(u => u.id === id ? { ...u, isActive: !currentStatus } : u))
    }

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="w-6 h-6 animate-spin text-blue-400" /></div>

    return (
        <div className="space-y-4">
            {/* Table Header / Filter */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <input
                        className="w-full bg-secondary/20 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                        placeholder="Buscar por nombre o email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    <span>Página 1 de 4</span>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600"><ChevronLeft className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400"><ChevronRight className="w-4 h-4" /></Button>
                    </div>
                </div>
            </div>

            {/* Table Body */}
            <div className="bg-secondary/10 border border-white/5 rounded-2xl overflow-hidden overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-white/5 border-b border-white/5">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">Usuario</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">Rol</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">Estado</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-500 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-white">{user.name}</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <Mail className="w-3 h-3" /> {user.email}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant="outline" className={cn(
                                        "text-[9px] uppercase",
                                        user.role === 'STAFF' ? "border-blue-500/30 text-blue-400 bg-blue-500/5" : "border-gray-800 text-gray-500"
                                    )}>
                                        {user.role}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant="outline" className={cn(
                                        "text-[9px] uppercase",
                                        user.isActive ? "border-green-500/30 text-green-500 bg-green-500/5" : "border-burgundy/30 text-burgundy bg-burgundy/5"
                                    )}>
                                        {user.isActive ? 'ACTIVO' : 'DEACTIVATED'}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className={cn("h-8 w-8 p-0", user.isActive ? "text-gray-600 hover:text-burgundy" : "text-green-500 hover:text-green-400")}
                                            onClick={() => toggleStatus(user.id, user.isActive)}
                                        >
                                            {user.isActive ? <UserX className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                                        </Button>
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-600 hover:text-white">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ")
}
