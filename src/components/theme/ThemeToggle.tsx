"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { useEffect, useState } from "react"

export function ThemeToggle() {
    const {theme, setTheme} = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])
    if (!mounted) {
        return <div className = "p-2 w-9 h-9" />
    }

    return (
        <button
            onClick={ ()=> setTheme(theme === "dark" ? "light" : "dark") }
            className="cursor-pointer p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:ring-2 ring-blue-400 transition-all">
            { theme === "dark" ?
                <Sun className = "w-5 h-5 text-yellow-500" />
                :
                <Moon className = "w-5 h-5 text-slate-700" />
            }
        </button>
    )
}