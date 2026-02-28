"use client"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"

const team = [
    { id: 1, name: "Dr. Ananya R.", role: "Founder & Lead Dermatologist", bio: "With over 15 years in aesthetic medicine, Dr. Ananya merges science with holistic beauty.", img: "https://i.pravatar.cc/300?img=42" },
    { id: 2, name: "Mia S.", role: "Creative Director - Hair", bio: "Internationally trained stylist specializing in bespoke balayage and structural cuts.", img: "https://i.pravatar.cc/300?img=44" },
    { id: 3, name: "Priya P.", role: "Bridal Artistry Lead", bio: "Creating flawless, long-wearing editorial and bridal looks for life's biggest moments.", img: "https://i.pravatar.cc/300?img=1" },
]

export default function AboutPage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] })

    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    return (
        <div className="min-h-screen bg-soft-cream dark:bg-deep-black transition-colors" ref={containerRef}>

            {/* Parallax Hero */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ y: yBg }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=2000"
                        alt="D'Beauty House Interior"
                        className="w-full h-[120%] object-cover -mt-[10%]"
                    />
                    <div className="absolute inset-0 bg-deep-black/60 dark:bg-deep-black/80"></div>
                </motion.div>

                <div className="relative z-10 text-center px-4 text-soft-cream">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="uppercase tracking-[0.3em] font-semibold text-xs md:text-sm mb-4 block text-gold"
                    >
                        The Heritage
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 max-w-4xl border-b border-gold/30 pb-8"
                    >
                        A Legacy of <span className="italic">Elegance</span>
                    </motion.h1>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-32 bg-deep-black text-soft-cream relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] pointer-events-none"></div>

                <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center md:text-left flex flex-col items-center">
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold mb-12 text-center">Our Philosophy</h2>

                    <div className="space-y-8 text-lg md:text-xl font-light text-white/80 leading-relaxed text-center">
                        <p>
                            Founded in the heart of Vadodara, <strong className="text-white font-serif">D'Beauty House</strong> emerged from a singular vision: to create a sanctuary where the art of aesthetics meets the science of wellness.
                        </p>
                        <p>
                            We believe that true beauty is not just about external enhancement, but about nurturing an inner radiance. Our approach is holistic, bespoke, and intimately tailored to your unique canvas.
                        </p>
                        <p>
                            From our architectural spaces designed for profound relaxation to our curated selection of high-performance, sustainable products, every detail at D'Beauty House is an invitation to elevate your senses.
                        </p>
                    </div>

                    {/* Core Values Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-center">
                        {[
                            { icon: "✨", title: "Artistry", desc: "Masterful techniques refined through global education." },
                            { icon: "🌿", title: "Purity", desc: "Commitment to clean, potent, and ethical formulations." },
                            { icon: "🤝", title: "Empathy", desc: "Deeply personalized care that honors your individuality." }
                        ].map((value, i) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className="p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm"
                            >
                                <span className="text-5xl mb-6 block">{value.icon}</span>
                                <h3 className="font-serif text-2xl text-gold mb-4">{value.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet The Team (3D Rotating Cards) */}
            <section className="py-32 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream border-t border-black/10 dark:border-white/10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="text-center mb-20">
                        <span className="uppercase tracking-[0.2em] font-semibold text-xs text-gold mb-4 block">The Masters</span>
                        <h2 className="font-serif text-5xl md:text-6xl">Meet Our Team</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
                        {team.map((member) => (
                            <div key={member.id} className="h-[500px] perspective-[1000px] group">
                                <TiltCard className="w-full h-full">
                                    <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative border border-black/10 dark:border-white/10">

                                        {/* Front of card */}
                                        <img
                                            src={member.img}
                                            alt={member.name}
                                            className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-30 transition-all duration-700"
                                        />

                                        {/* Content overlay */}
                                        <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-deep-black/90 via-deep-black/40 to-transparent">
                                            <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                                                <h3 className="font-serif text-3xl text-white mb-2">{member.name}</h3>
                                                <p className="text-gold uppercase tracking-widest text-xs font-semibold mb-6">{member.role}</p>

                                                <p className="text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                                    {member.bio}
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                </TiltCard>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
