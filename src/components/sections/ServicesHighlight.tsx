"use client"
import { useRef } from "react"
import { TiltCard } from "@/components/ui/TiltCard"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger)

const services = [
    { id: 1, title: 'Signature Hair Styling', desc: 'Precision cuts and bespoke coloring tailored to your personal aesthetic.', icon: '✂️' },
    { id: 2, title: 'Advanced Skincare', desc: 'Medical-grade facials and rejuvenating treatments for a radiant glow.', icon: '✨' },
    { id: 3, title: 'Luxury Nail Care', desc: 'Indulgent manicures and pedicures with premium long-lasting polishes.', icon: '💅' },
    { id: 4, title: 'Bridal Makeup', desc: 'Flawless, long-wearing makeup artistry for your most special day.', icon: '💍' },
    { id: 5, title: 'Wellness & Massage', desc: 'Holistic therapies to release tension and restore inner harmony.', icon: '💆‍♀️' },
    { id: 6, title: 'Lash & Brow Artistry', desc: 'Expert shaping, lifting, and extensions to frame your face perfectly.', icon: '👁️' },
]

export function ServicesHighlight() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!container.current) return
        const cards = container.current.querySelectorAll('.service-card')

        gsap.from(cards, {
            y: 100,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
            }
        })
    }, { scope: container })

    return (
        <section className="py-32 bg-deep-black text-soft-cream overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl" ref={container}>
                <div className="text-center mb-20">
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-gold mb-6">Our Services</h2>
                    <p className="text-white/60 max-w-2xl mx-auto text-lg md:text-xl font-light">Curated treatments designed to enhance your natural beauty and provide profound relaxation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div key={service.id} className="service-card h-80 perspective-[1000px]">
                            <TiltCard className="w-full h-full">
                                <div className="glass-dark w-full h-full rounded-3xl p-8 flex flex-col justify-between hover:border-gold/50 border border-white/5 transition-colors group relative overflow-hidden">
                                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative z-10">
                                        <span className="text-4xl mb-6 block drop-shadow-lg">{service.icon}</span>
                                        <h3 className="font-serif text-3xl text-white mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
                                        <p className="text-white/60 leading-relaxed font-light">{service.desc}</p>
                                    </div>
                                    <Link href="/services" className="relative z-10 uppercase tracking-widest text-sm font-semibold text-gold flex items-center gap-2 group-hover:gap-4 transition-all w-fit">
                                        Book Now <span className="text-lg">→</span>
                                    </Link>
                                </div>
                            </TiltCard>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Link href="/services" className="inline-block border-b-2 border-gold pb-1 text-gold uppercase tracking-widest text-sm font-semibold hover:text-white hover:border-white transition-colors">
                        View All Services
                    </Link>
                </div>
            </div>
        </section>
    )
}
