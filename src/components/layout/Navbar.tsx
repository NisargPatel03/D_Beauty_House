"use client"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navbar() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        setMounted(true)
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
        { name: "About", href: "/about" },
        { name: "Gallery", href: "/gallery" },
        { name: "Pricing", href: "/pricing" },
        { name: "Contact", href: "/contact" },
    ]

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300",
                isScrolled ? "glass shadow-sm py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 z-50 group">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-gold/40 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors shadow-lg">
                        <img src="/logo.jpeg" alt="D'Beauty House Logo" className="w-full h-full object-cover" />
                    </div>
                    <span className="font-serif font-semibold text-xl tracking-wider hidden sm:block">
                        D'Beauty House
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-widest hover:text-gold transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4 z-50">
                    <Link
                        href="/booking"
                        className="hidden md:inline-flex items-center justify-center px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-deep-black transition-all duration-300 rounded-full text-sm tracking-wider uppercase"
                    >
                        Book Now
                    </Link>

                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "md:hidden fixed inset-0 bg-soft-cream dark:bg-deep-black z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500",
                    mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
                )}
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-2xl font-serif tracking-widest hover:text-gold transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
                <Link
                    href="/booking"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-4 px-8 py-3 bg-gold text-deep-black rounded-full uppercase tracking-wider font-semibold"
                >
                    Book Appointment
                </Link>
            </div>
        </header>
    )
}
