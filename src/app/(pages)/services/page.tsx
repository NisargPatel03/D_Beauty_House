"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import Link from "next/link"

const categories = ["All", "Hair", "Skincare", "Nails", "Makeup", "Wellness", "Bridal"]

const allServices = [
    { id: 1, category: "Hair", title: "Signature Balayage", price: "₹8,500", duration: "120 min", icon: "✂️", desc: "Custom hand-painted highlights tailored to your face shape and base color for a natural, seamlessly blended transition." },
    { id: 2, category: "Hair", title: "Keratin Ritual", price: "₹6,000", duration: "90 min", icon: "✨", desc: "Intensive smoothing treatment that eliminates frizz and restores luminous shine to damaged hair." },
    { id: 3, category: "Skincare", title: "24K Gold Facial", price: "₹4,500", duration: "60 min", icon: "🌟", desc: "Luxurious anti-aging treatment using pure 24K gold foil to improve elasticity and deeply hydrate the skin." },
    { id: 4, category: "Skincare", title: "Hydrafacial MD", price: "₹5,500", duration: "45 min", icon: "💧", desc: "Medical-grade resurfacing treatment that clears out pores and hydrates skin in one seamless step." },
    { id: 5, category: "Nails", title: "Gel Extensions", price: "₹2,500", duration: "75 min", icon: "💅", desc: "Premium builder gel extensions with custom nail art and long-lasting glossy finish." },
    { id: 6, category: "Makeup", title: "Airbrush Glam", price: "₹7,000", duration: "60 min", icon: "💄", desc: "Flawless, water-resistant high definition makeup application perfect for events and photography." },
    { id: 7, category: "Wellness", title: "Aromatherapy Massage", price: "₹3,500", duration: "60 min", icon: "💆‍♀️", desc: "Full body relaxation using custom blended essential oils to relieve tension and restore balance." },
    { id: 8, category: "Bridal", title: "Bridal Master Package", price: "₹25,000", duration: "300 min", icon: "💍", desc: "Comprehensive bridal styling including HD makeup, intricate hair styling, draping, and pre-bridal consultation." },
]

export default function ServicesPage() {
    const [activeCategory, setActiveCategory] = useState("All")

    const filteredServices = activeCategory === "All"
        ? allServices
        : allServices.filter(s => s.category === activeCategory)

    return (
        <div className="min-h-screen bg-soft-cream dark:bg-deep-black transition-colors pt-32 pb-24">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="font-serif text-5xl md:text-6xl text-deep-black dark:text-soft-cream mb-6">Our Services</h1>
                        <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg">
                            Explore our comprehensive menu of premium treatments designed to elevate your beauty and wellness journey.
                        </p>
                    </motion.div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((cat, i) => (
                        <motion.button
                            key={cat}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.4 }}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full text-sm tracking-wider uppercase transition-all duration-300 ${activeCategory === cat
                                    ? "bg-gold text-deep-black font-semibold shadow-lg"
                                    : "bg-white/50 dark:bg-white/5 text-deep-black dark:text-soft-cream hover:bg-gold/20 dark:hover:bg-gold/20"
                                }`}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredServices.map((service) => (
                            <motion.div
                                key={service.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="h-[420px] perspective-[1000px] group"
                            >
                                <TiltCard className="w-full h-full">
                                    <div className="w-full h-full rounded-2xl p-8 flex flex-col justify-between bg-white dark:bg-white/5 shadow-xl border border-black/5 dark:border-white/10 group-hover:border-gold/50 transition-colors relative overflow-hidden">

                                        {/* Hover Reveal Background */}
                                        <div className="absolute inset-0 bg-deep-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>

                                        <div className="relative z-10 flex flex-col h-full">
                                            {/* Top section */}
                                            <div className="flex justify-between items-start mb-6">
                                                <span className="text-5xl drop-shadow-md group-hover:scale-110 transition-transform duration-500">{service.icon}</span>
                                                <div className="text-right">
                                                    <span className="block font-serif text-2xl text-gold">{service.price}</span>
                                                    <span className="text-xs uppercase tracking-widest text-black/40 dark:text-white/40 group-hover:text-white/40 transition-colors">{service.duration}</span>
                                                </div>
                                            </div>

                                            <h3 className="font-serif text-2xl text-deep-black dark:text-white group-hover:text-gold transition-colors mb-4">{service.title}</h3>

                                            <div className="flex-grow">
                                                <p className="text-black/60 dark:text-white/60 group-hover:text-white/80 transition-colors text-sm leading-relaxed translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-500 delay-100">
                                                    {service.desc}
                                                </p>
                                            </div>

                                            <div className="mt-auto">
                                                <Link
                                                    href={`/booking?service=${service.id}`}
                                                    className="w-full py-3 border border-gold text-gold rounded-full flex items-center justify-center uppercase tracking-widest text-xs font-semibold group-hover:bg-gold group-hover:text-deep-black transition-colors"
                                                >
                                                    Book This Service
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </TiltCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

            </div>
        </div>
    )
}
