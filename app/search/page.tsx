"use client"

import { useState, useEffect } from "react"
import { SearchHeader } from "@/components/partners/search-header"
import { PartnerGrid } from "@/components/partners/partner-grid"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export default function SearchPage() {
    const [filters, setFilters] = useState({
        cityId: "",
        role: "BOTH",
        level: [],
        styles: [],
        dateStart: null,
        dateEnd: null,
    })

    return (
        <div className="min-h-screen bg-background flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <SearchHeader
                    filters={filters}
                    setFilters={setFilters}
                />

                <div className="mt-8">
                    <PartnerGrid filters={filters} />
                </div>
            </main>

            <Footer />
        </div>
    )
}
