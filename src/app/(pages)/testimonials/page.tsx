"use client"
import { motion } from "framer-motion"
import { Star } from "lucide-react"

const reviews = [
    { id: 1, name: "Aisha Sharma", service: "Bridal Package", text: "Absolute perfection. They made me feel like the most beautiful bride.", rating: 5, date: "Aug 2026", img: "https://i.pravatar.cc/150?img=43" },
    { id: 2, name: "Rahul V.", service: "Mens Grooming", text: "The attention to detail in their cutting technique is unmatched in Vadodara.", rating: 5, date: "Jul 2026", img: "https://i.pravatar.cc/150?img=11" },
    { id: 3, name: "Priya P.", service: "Hydrafacial", text: "My skin has never looked better. The ambiance is incredibly relaxing.", rating: 5, date: "Sep 2026", img: "https://i.pravatar.cc/150?img=5" },
    { id: 4, name: "Nisha Desai", service: "Balayage", text: "Elena understood exactly what I wanted. The color transition is so seamless.", rating: 5, date: "Jun 2026", img: "https://i.pravatar.cc/150?img=9" },
    { id: 5, name: "Dr. Kavya", service: "Aromatherapy", text: "The only place I go to unwind after long shifts. Highly recommended.", rating: 5, date: "May 2026", img: "https://i.pravatar.cc/150?img=32" },
]

export default function TestimonialsPage() {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream">
            <div className="container mx-auto px-4 max-w-7xl">

                <div className="text-center mb-20">
                    <span className="uppercase tracking-[0.3em] font-semibold text-xs text-gold mb-4 block">Client Voids</span>
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Love Notes</h1>
                    <p className="max-w-2xl mx-auto text-lg opacity-70">Don't just take our word for it. Read what our esteemed clients have to say.</p>
                </div>

                {/* Masonry Layout grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 mb-24">
                    {reviews.map((review, i) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
                            className="break-inside-avoid bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-8 shadow-lg hover:shadow-xl hover:border-gold/30 transition-all"
                        >
                            <div className="flex gap-1 text-gold mb-6">
                                {[...Array(review.rating)].map((_, idx) => (
                                    <Star key={idx} size={16} fill="currentColor" />
                                ))}
                            </div>

                            <p className="font-serif text-lg md:text-xl leading-relaxed mb-8 opacity-90 italic">
                                "{review.text}"
                            </p>

                            <div className="flex items-center justify-between border-t border-black/10 dark:border-white/10 pt-6">
                                <div className="flex items-center gap-4">
                                    <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-gold" />
                                    <div>
                                        <h4 className="font-semibold text-sm">{review.name}</h4>
                                        <span className="text-gold text-xs uppercase tracking-widest">{review.service}</span>
                                    </div>
                                </div>
                                <span className="text-xs opacity-50">{review.date}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Submit Review Form */}
                <div className="max-w-3xl mx-auto bg-gold text-deep-black rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-[80px] pointer-events-none"></div>

                    <div className="relative z-10 text-center mb-10">
                        <h2 className="font-serif text-4xl mb-4">Share Your Experience</h2>
                        <p className="opacity-80">We constantly strive to elevate our artistry. Your feedback means everything to us.</p>
                    </div>

                    <form className="relative z-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <input type="text" placeholder="Your Name" className="w-full bg-white/20 border border-deep-black/20 text-deep-black placeholder-deep-black/60 rounded-xl px-4 py-3 focus:outline-none focus:border-deep-black transition-colors" required />
                            </div>
                            <div>
                                <select className="w-full bg-white/20 border border-deep-black/20 text-deep-black rounded-xl px-4 py-3 focus:outline-none focus:border-deep-black transition-colors appearance-none" required>
                                    <option value="" disabled selected>Select Service...</option>
                                    <option value="Hair">Hair & Styling</option>
                                    <option value="Skincare">Skincare & Facials</option>
                                    <option value="Bridal">Bridal Package</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <div className="flex gap-2 mb-2 justify-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button type="button" key={star} className="text-deep-black hover:scale-110 transition-transform">
                                        <Star size={24} strokeWidth={1} fill="currentColor" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <textarea placeholder="Tell us about your transformation..." rows={4} className="w-full bg-white/20 border border-deep-black/20 text-deep-black placeholder-deep-black/60 rounded-xl px-4 py-3 focus:outline-none focus:border-deep-black transition-colors resize-none" required></textarea>
                        </div>

                        <button type="submit" className="w-full py-4 bg-deep-black text-soft-cream rounded-xl uppercase tracking-widest font-semibold hover:bg-white hover:text-deep-black transition-colors shadow-xl">
                            Submit Review
                        </button>
                    </form>
                </div>

            </div>
        </div>
    )
}
