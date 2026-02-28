"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
    {
        id: 1,
        name: "Aisha Sharma",
        service: "Bridal Full Package",
        text: "The team at D'Beauty House made my wedding day absolutely magical. The 3D makeup technique they use is flawless and lasted 16 hours without a touch-up!",
        rating: 5,
        image: "https://i.pravatar.cc/150?img=43"
    },
    {
        id: 2,
        name: "Priya Patel",
        service: "Advanced Skincare",
        text: "I've been going here for my monthly hydro-facials and the glow is unreal. The ambiance alone makes you feel like royalty.",
        rating: 5,
        image: "https://i.pravatar.cc/150?img=45"
    },
    {
        id: 3,
        name: "Meera Desai",
        service: "Signature Hair Coloring",
        text: "They completely saved my damaged hair and the balayage is exactly what I dreamed of. Masterclass expertise combined with pure luxury.",
        rating: 5,
        image: "https://i.pravatar.cc/150?img=32"
    }
]

export function TestimonialCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

    return (
        <section className="py-32 bg-deep-black text-soft-cream overflow-hidden relative">
            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

            <div className="container mx-auto px-4 z-10">
                <div className="text-center mb-16">
                    <span className="uppercase tracking-widest text-xs font-semibold text-gold mb-4 md:mb-6 block">Client Stories</span>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">Words of Praise</h2>
                </div>

                <div className="max-w-4xl mx-auto relative h-[400px] md:h-[300px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 50, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -50, scale: 0.95 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 flex flex-col items-center text-center justify-center p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10"
                        >
                            <div className="flex gap-1 text-gold mb-6">
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <Star key={i} size={20} fill="currentColor" />
                                ))}
                            </div>

                            <p className="font-serif text-xl md:text-3xl leading-relaxed mb-8 italic text-white/90">
                                "{testimonials[currentIndex].text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonials[currentIndex].image}
                                    alt={testimonials[currentIndex].name}
                                    className="w-14 h-14 rounded-full object-cover border-2 border-gold"
                                />
                                <div className="text-left">
                                    <h4 className="font-semibold text-white tracking-wide">{testimonials[currentIndex].name}</h4>
                                    <span className="text-gold text-sm tracking-wider uppercase">{testimonials[currentIndex].service}</span>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 md:-left-20 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors z-20 bg-deep-black/50"
                        aria-label="Previous testimonial"
                        suppressHydrationWarning
                    >
                        <ChevronLeft />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 md:-right-20 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors z-20 bg-deep-black/50"
                        aria-label="Next testimonial"
                        suppressHydrationWarning
                    >
                        <ChevronRight />
                    </button>
                </div>
            </div>
        </section>
    )
}
