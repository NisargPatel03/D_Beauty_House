"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { Calendar, Tag } from "lucide-react"

const promos = [
    { id: 1, title: "Summer Radiant Glow", desc: "Book any facial and receive a complimentary 30-minute stress-relief massage.", badge: "Ends Aug 31", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800" },
    { id: 2, title: "Bridal Party Bundle", desc: "Book for 4 or more bridesmaids and the bride's makeup and hair trial is on us.", badge: "Ongoing", img: "https://images.unsplash.com/photo-1542038383-cc938c4ab758?auto=format&fit=crop&q=80&w=800" },
    { id: 3, title: "Weekday Reset", desc: "Enjoy 20% off all a la carte services booked between Tuesday and Thursday before 2 PM.", badge: "Valid Tue-Thu", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800" },
]

const events = [
    { id: 1, date: "Sept 15, 2026", title: "Masterclass: Everyday Glamour", desc: "Learn the secrets of a flawless 15-minute makeup routine with our lead artist Mia." },
    { id: 2, date: "Oct 10, 2026", title: "Skincare Anatomy 101", desc: "An exclusive evening with Dr. Ananya discussing ingredient efficacy and barrier repair." },
]

export default function PromotionsPage() {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream">

            {/* Hero Banner */}
            <div className="container mx-auto px-4 mb-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl flex items-center group"
                >
                    <img src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80&w=1600" alt="Promotions Hero" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-r from-deep-black/90 via-deep-black/60 to-transparent"></div>

                    <div className="relative z-10 p-8 md:p-16 max-w-2xl">
                        <span className="bg-gold text-deep-black px-4 py-1 rounded-full text-xs uppercase tracking-widest font-semibold mb-6 inline-block">Featured Offer</span>
                        <h1 className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight">The Ultimate <br /> Rejuvenation Package</h1>
                        <p className="text-white/80 text-lg mb-8">Experience a full day of luxury for 30% less. Limited time only.</p>
                        <Link href="/booking" className="inline-block px-8 py-3 bg-white text-deep-black hover:bg-gold transition-colors rounded-full uppercase tracking-wider text-sm font-semibold">
                            Claim Offer
                        </Link>
                    </div>
                </motion.div>
            </div>

            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

                    {/* Promos Grid */}
                    <div className="lg:col-span-2">
                        <h2 className="font-serif text-4xl md:text-5xl mb-10 flex items-center gap-4">
                            <Tag className="text-gold" size={36} /> Current Promotions
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {promos.map((promo, i) => (
                                <motion.div
                                    key={promo.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.6 }}
                                    className="bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden group hover:shadow-xl transition-all hover:border-gold/50"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={promo.img} alt={promo.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-4 right-4 bg-deep-black/80 backdrop-blur-sm text-gold px-3 py-1 rounded-full text-xs uppercase tracking-widest font-semibold">
                                            {promo.badge}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-serif text-2xl mb-3 group-hover:text-gold transition-colors">{promo.title}</h3>
                                        <p className="opacity-70 text-sm leading-relaxed mb-6">{promo.desc}</p>
                                        <Link href="/booking" className="text-gold uppercase tracking-widest text-xs font-semibold hover:underline flex items-center gap-2">
                                            Book Now <span>→</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Events Sidebar */}
                    <div>
                        <h2 className="font-serif text-4xl mb-10 border-b border-black/10 dark:border-white/10 pb-4 flex items-center gap-4">
                            <Calendar className="text-gold" size={32} /> Upcoming Events
                        </h2>

                        <div className="space-y-8">
                            {events.map((event, i) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2, duration: 0.6 }}
                                    className="relative pl-8 border-l-2 border-gold/30 hover:border-gold transition-colors"
                                >
                                    <div className="absolute top-0 left-[-5px] w-2 h-2 rounded-full bg-gold"></div>
                                    <span className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2">{event.date}</span>
                                    <h3 className="font-serif text-xl mb-2">{event.title}</h3>
                                    <p className="opacity-70 text-sm leading-relaxed mb-4">{event.desc}</p>
                                    <button className="text-xs uppercase tracking-widest font-semibold hover:text-gold transition-colors border border-black/20 dark:border-white/20 px-4 py-2 rounded-full hover:border-gold">
                                        RSVP Now
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
