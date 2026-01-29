"use client"

import Link from "next/link"

export function Logo() {
    return (
        <Link
            href="/"
            className="group flex flex-col items-start leading-none focus:outline-none"
        >
            <span className="font-serif font-black text-xl tracking-[0.1em] text-luxury group-hover:opacity-80 transition-opacity">
                TANGO
            </span>
            <span className="font-serif font-light text-[10px] tracking-[0.4em] text-white/40 pl-0.5">
                BUDDY
            </span>
        </Link>
    )
}
