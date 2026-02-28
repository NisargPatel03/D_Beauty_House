"use client"
import { useEffect, useRef } from "react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"

function Counter({ from, to, suffix = "", prefix = "" }: { from: number; to: number; suffix?: string; prefix?: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: "-100px" })

    const spring = useSpring(from, { damping: 30, stiffness: 40, mass: 1 })
    const display = useTransform(spring, (current) => Math.round(current).toString())

    useEffect(() => {
        if (inView) {
            spring.set(to)
        }
    }, [inView, spring, to])

    return (
        <span ref={ref} className="font-serif text-5xl md:text-6xl text-gold mb-4 block drop-shadow-sm">
            {prefix}<motion.span>{display}</motion.span>{suffix}
        </span>
    )
}

const stats = [
    { id: 1, value: 15, suffix: 'k+', label: 'Happy Clients' },
    { id: 2, value: 50, suffix: '+', label: 'Expert Specialists' },
    { id: 3, value: 12, suffix: '', label: 'Years of Excellence' },
    { id: 4, value: 100, suffix: '%', label: 'Natural Products' },
]

export function StatsCounter() {
    return (
        <section className="py-24 bg-soft-cream dark:bg-deep-black/95 transition-colors border-y border-gold/20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="flex flex-col items-center justify-center"
                        >
                            <Counter from={0} to={stat.value} suffix={stat.suffix} />
                            <span className="uppercase tracking-widest text-xs font-semibold text-deep-black dark:text-soft-cream/80">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
