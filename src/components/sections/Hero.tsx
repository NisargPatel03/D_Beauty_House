"use client"
import { motion } from "framer-motion"
import { HeroParticles } from "@/components/3d/HeroParticles"
import Link from "next/link"

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-soft-cream dark:bg-deep-black transition-colors duration-500 pt-20">
            {/* 3D Canvas Background */}
            <HeroParticles />

            {/* Content */}
            <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    <span className="text-gold tracking-[0.3em] uppercase text-sm md:text-base font-semibold mb-6 block drop-shadow-sm">
                        Welcome to D'Beauty House
                    </span>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium mb-8 text-deep-black dark:text-soft-cream max-w-5xl leading-tight drop-shadow-md">
                        Where Timeless <span className="italic text-gradient-gold">Beauty</span> Begins
                    </h1>
                    <p className="text-black/70 dark:text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                        Experience the pinnacle of luxury, wellness, and self-care. Book your appointment today and step into a world of transformation.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link
                            href="/booking"
                            className="px-10 py-4 bg-gold text-deep-black rounded-full font-semibold uppercase tracking-wider hover:bg-white transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,135,0.6)] shadow-[0_0_20px_rgba(212,175,135,0.3)]"
                        >
                            Book an Appointment
                        </Link>
                        <Link
                            href="/services"
                            className="px-10 py-4 border border-gold text-gold rounded-full font-semibold uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 backdrop-blur-sm"
                        >
                            Explore Services
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
