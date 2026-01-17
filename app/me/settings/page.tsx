"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download, Trash2, AlertTriangle, Shield, Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/toast-provider"
import { StripeConnectButton } from "@/components/stripe/connect-stripe-button"

export default function SettingsPage() {
    const router = useRouter()
    const { showToast } = useToast()
    const [showDeleteSection, setShowDeleteSection] = useState(false)
    const [deletePassword, setDeletePassword] = useState("")
    const [deleteConfirmation, setDeleteConfirmation] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)
    const [isExporting, setIsExporting] = useState(false)

    const handleExportData = async () => {
        setIsExporting(true)
        try {
            const response = await fetch("/api/me/export")
            if (!response.ok) throw new Error("Export failed")

            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `tangoatlas-data-export-${Date.now()}.json`
            document.body.appendChild(a)
            a.click()
            window.URL.revokeObjectURL(url)
            document.body.removeChild(a)

            showToast("success", "Data exported successfully")
        } catch (error) {
            showToast("error", "Failed to export data")
        } finally {
            setIsExporting(false)
        }
    }

    const handleDeleteAccount = async () => {
        if (deleteConfirmation !== "DELETE MY ACCOUNT") {
            showToast("error", "Please type 'DELETE MY ACCOUNT' exactly")
            return
        }

        if (!deletePassword) {
            showToast("error", "Please enter your password")
            return
        }

        setIsDeleting(true)
        try {
            const response = await fetch("/api/me/delete-account", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    password: deletePassword,
                    confirmation: deleteConfirmation
                })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Deletion failed")
            }

            showToast("success", "Account deletion initiated. You will be logged out.")

            // Wait 2 seconds then logout
            setTimeout(() => {
                window.location.href = "/api/auth/signout"
            }, 2000)

        } catch (error: any) {
            showToast("error", error.message || "Failed to delete account")
            setIsDeleting(false)
        }
    }

    return (
        <div className="min-h-screen bg-charcoal flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
                <div className="space-y-8">
                    {/* Header */}
                    <div className="space-y-2">
                        <h1 className="text-4xl font-serif text-white">Settings</h1>
                        <p className="text-gray-500">Manage your account and privacy settings</p>
                    </div>

                    {/* Subscription & Payments */}
                    <Card className="bg-emerald-900/10 border-emerald-500/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-white">
                                <Shield className="w-5 h-5 text-emerald-400" />
                                Monetización & Pagos
                            </CardTitle>
                            <CardDescription className="text-gray-400">
                                Gestiona tus ingresos como profesional
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start justify-between p-4 bg-white/5 border border-white/5 rounded-xl">
                                <div className="flex-1">
                                    <h3 className="text-white font-bold mb-1 flex items-center gap-2">
                                        <Download className="w-4 h-4 text-emerald-400" />
                                        Stripe Connect
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Conecta tu cuenta bancaria para recibir pagos por tus servicios y reservas.
                                    </p>
                                </div>
                                <StripeConnectButton />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Privacy & Data Section */}
                    <Card className="bg-secondary/10 border-white/5">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-white">
                                <Shield className="w-5 h-5 text-gold" />
                                Privacy & Data
                            </CardTitle>
                            <CardDescription className="text-gray-500">
                                Control your data and privacy settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Export Data */}
                            <div className="flex items-start justify-between p-4 bg-white/5 border border-white/5 rounded-xl">
                                <div className="flex-1">
                                    <h3 className="text-white font-bold mb-1 flex items-center gap-2">
                                        <Download className="w-4 h-4 text-gold" />
                                        Export Your Data
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Download all your personal data in JSON format (GDPR Art. 20)
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={handleExportData}
                                    disabled={isExporting}
                                    className="ml-4"
                                >
                                    {isExporting ? "Exporting..." : "Export"}
                                </Button>
                            </div>

                            {/* Profile Visibility */}
                            <div className="flex items-start justify-between p-4 bg-white/5 border border-white/5 rounded-xl">
                                <div className="flex-1">
                                    <h3 className="text-white font-bold mb-1 flex items-center gap-2">
                                        <Eye className="w-4 h-4 text-gold" />
                                        Profile Visibility
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Control who can see your profile in searches
                                    </p>
                                </div>
                                <Button variant="outline" className="ml-4">
                                    Manage
                                </Button>
                            </div>

                            {/* Location Privacy */}
                            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                                <h3 className="text-blue-400 font-bold mb-2 text-sm">
                                    🔒 Your Location Privacy
                                </h3>
                                <p className="text-gray-400 text-xs">
                                    We only show your city and country, never your exact address or GPS coordinates.
                                    You can change your location anytime from your profile.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Danger Zone */}
                    <Card className="bg-rose-500/5 border-rose-500/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-rose-400">
                                <AlertTriangle className="w-5 h-5" />
                                Danger Zone
                            </CardTitle>
                            <CardDescription className="text-gray-500">
                                Irreversible actions
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!showDeleteSection ? (
                                <div className="flex items-start justify-between p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                                    <div className="flex-1">
                                        <h3 className="text-white font-bold mb-1 flex items-center gap-2">
                                            <Trash2 className="w-4 h-4 text-rose-400" />
                                            Delete Account
                                        </h3>
                                        <p className="text-gray-400 text-sm">
                                            Permanently delete your account and all associated data
                                        </p>
                                    </div>
                                    <Button
                                        variant="destructive"
                                        onClick={() => setShowDeleteSection(true)}
                                        className="ml-4"
                                    >
                                        Delete Account
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-6 p-6 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                                    <div>
                                        <h3 className="text-rose-400 font-bold mb-3 text-lg">
                                            Are you absolutely sure?
                                        </h3>
                                        <p className="text-gray-400 text-sm mb-4">
                                            This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                                        </p>
                                    </div>

                                    {/* What will be deleted */}
                                    <div className="bg-charcoal/50 border border-white/5 rounded-lg p-4">
                                        <h4 className="text-white font-bold mb-2 text-sm">What will be deleted:</h4>
                                        <ul className="text-gray-400 text-xs space-y-1">
                                            <li>✓ Your profile and tango information</li>
                                            <li>✓ All your connections</li>
                                            <li>✓ Your messages (will be anonymized)</li>
                                            <li>✓ Your events, services, and bookings</li>
                                            <li>✓ Your trip plans</li>
                                            <li>✓ All notifications and preferences</li>
                                        </ul>
                                        <p className="text-amber-400 text-xs mt-3">
                                            ⚠️ You have 30 days to cancel this deletion by contacting support.
                                        </p>
                                    </div>

                                    {/* Confirmation Form */}
                                    <div className="space-y-4">
                                        <div>
                                            <Label htmlFor="delete-password" className="text-white">
                                                Enter your password to confirm
                                            </Label>
                                            <Input
                                                id="delete-password"
                                                type="password"
                                                value={deletePassword}
                                                onChange={(e) => setDeletePassword(e.target.value)}
                                                className="mt-2 bg-charcoal border-white/10 text-white"
                                                placeholder="Your password"
                                            />
                                        </div>

                                        <div>
                                            <Label htmlFor="delete-confirmation" className="text-white">
                                                Type <code className="bg-rose-500/20 px-2 py-1 rounded text-rose-400">DELETE MY ACCOUNT</code> to confirm
                                            </Label>
                                            <Input
                                                id="delete-confirmation"
                                                type="text"
                                                value={deleteConfirmation}
                                                onChange={(e) => setDeleteConfirmation(e.target.value)}
                                                className="mt-2 bg-charcoal border-white/10 text-white"
                                                placeholder="DELETE MY ACCOUNT"
                                            />
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3">
                                        <Button
                                            variant="outline"
                                            onClick={() => {
                                                setShowDeleteSection(false)
                                                setDeletePassword("")
                                                setDeleteConfirmation("")
                                            }}
                                            disabled={isDeleting}
                                            className="flex-1"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            onClick={handleDeleteAccount}
                                            disabled={isDeleting || deleteConfirmation !== "DELETE MY ACCOUNT"}
                                            className="flex-1"
                                        >
                                            {isDeleting ? "Deleting..." : "Delete My Account Forever"}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Legal Links */}
                    <div className="text-center space-y-2">
                        <p className="text-gray-600 text-sm">
                            Questions about your data or privacy?
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center text-sm">
                            <a href="/legal/privacy" className="text-gold hover:underline">
                                Privacy Policy
                            </a>
                            <span className="text-gray-700">•</span>
                            <a href="/legal/terms" className="text-gold hover:underline">
                                Terms of Service
                            </a>
                            <span className="text-gray-700">•</span>
                            <a href="mailto:[email protected]" className="text-gold hover:underline">
                                Contact Privacy Team
                            </a>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
