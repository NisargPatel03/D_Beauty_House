"use client"
import { motion } from "framer-motion"
import { Instagram } from "lucide-react"

const images = [
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1512496015851-a1c8bc298156?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800"
]

export function InstagramFeed() {
    return (
        <section className="py-24 bg-soft-cream dark:bg-deep-black transition-colors overflow-hidden">
            <div className="container mx-auto px-4 text-center mb-16">
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-deep-black dark:text-soft-cream mb-6 flex items-center justify-center gap-4">
                    <Instagram size={48} className="text-gold" />
                    Join The Gram
                </h2>
                <p className="text-black/60 dark:text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-light">
                    Follow <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gold font-semibold hover:underline">@dbeautyhouse</a> for daily inspiration, transformations, and exclusive tips.
                </p>
            </div>

            <div className="flex w-full overflow-hidden group">
                <motion.div
                    className="flex space-x-4 md:space-x-8 px-4 md:px-8 shrink-0 min-w-full justify-around items-center"
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ duration: 40, ease: "linear", repeat: Infinity }}
                >
                    {images.map((src, idx) => (
                        <div key={idx} className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-2xl border-4 border-white/50 dark:border-white/10 shadow-xl group-hover:scale-[0.98] transition-transform duration-500 hover:!scale-105 hover:z-10 cursor-pointer">
                            <img src={src} alt="Instagram feed photo" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram size={40} className="text-white drop-shadow-lg" />
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Duplicate for infinite seamless scroll */}
                <motion.div
                    className="flex space-x-4 md:space-x-8 px-4 md:px-8 shrink-0 min-w-full justify-around items-center"
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ duration: 40, ease: "linear", repeat: Infinity }}
                >
                    {images.map((src, idx) => (
                        <div key={idx + images.length} className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-2xl border-4 border-white/50 dark:border-white/10 shadow-xl group-hover:scale-[0.98] transition-transform duration-500 hover:!scale-105 hover:z-10 cursor-pointer">
                            <img src={src} alt="Instagram feed photo" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram size={40} className="text-white drop-shadow-lg" />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
