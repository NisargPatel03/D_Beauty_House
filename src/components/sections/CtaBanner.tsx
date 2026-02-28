"use client"
import Link from "next/link"
import { motion } from "framer-motion"

export function CtaBanner() {
    return (
        <section className="py-32 relative overflow-hidden bg-gold text-deep-black">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_0%,transparent_100%)] mix-blend-overlay pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-6 block opacity-80">
                        Your Journey Awaits
                    </span>
                    <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight max-w-4xl">
                        Ready to Reveal <br className="hidden md:block" /> Your True Radiance?
                    </h2>
                    <p className="max-w-xl mx-auto mb-12 text-lg md:text-xl opacity-80 leading-relaxed font-light">
                        Join the exclusive clientele of D'Beauty House and experience transformative wellness tailored just for you.
                    </p>

                    <Link
                        href="/booking"
                        className="group relative inline-flex items-center justify-center px-12 py-5 bg-deep-black text-soft-cream rounded-full font-semibold uppercase tracking-widest overflow-hidden transition-transform hover:scale-105 shadow-2xl"
                    >
                        <span className="relative z-10">Reserve Your Appointment</span>
                        <div className="absolute inset-0 h-full w-full bg-white/10 group-hover:scale-110 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0"></div>
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
