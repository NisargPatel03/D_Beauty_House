"use client"
import Link from 'next/link'
import { motion } from 'framer-motion'
import { HeroParticles } from '@/components/3d/HeroParticles'

export default function NotFound() {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-soft-cream dark:bg-deep-black text-deep-black dark:text-soft-cream">
            {/* Reusing the beautiful 3D particles from Hero */}
            <div className="absolute inset-0 opacity-50 dark:opacity-30">
                <HeroParticles />
            </div>

            <div className="relative z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="font-serif text-[12rem] md:text-[18rem] text-gold/20 block leading-none font-bold">404</span>
                    <div className="-mt-16 md:-mt-24 mb-12">
                        <h1 className="font-serif text-4xl md:text-5xl mb-4">Page Not Found</h1>
                        <p className="text-lg opacity-70 max-w-md mx-auto">
                            The beauty you are looking for seems to have faded into the background. Let's get you back to the sanctuary.
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="inline-block px-10 py-4 bg-gold text-deep-black rounded-full font-semibold uppercase tracking-wider hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,135,0.4)]"
                    >
                        Return Home
                    </Link>
                </motion.div>
            </div>
        </div>
    )
}
