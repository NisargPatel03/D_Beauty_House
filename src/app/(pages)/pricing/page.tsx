"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Check } from "lucide-react"

const packages = [
    {
        id: 1,
        name: "Essential Elegance",
        price: "₹12,000",
        savings: "Save 15%",
        desc: "A perfect monthly reset for maintenance and relaxation.",
        features: [
            "Signature Hair Spa",
            "Classic Manicure & Pedicure",
            "Express Glow Facial",
            "30-min Stress Relief Massage"
        ],
        highlight: false
    },
    {
        id: 2,
        name: "The Royal Treatment",
        price: "₹25,000",
        savings: "Save 25%",
        desc: "Our most coveted all-day transformative experience.",
        features: [
            "Advanced Color & Balayage",
            "Hydrafacial MD",
            "Gel Nail Extensions",
            "Full Body Aromatherapy",
            "Complimentary Champagne"
        ],
        highlight: true
    },
    {
        id: 3,
        name: "Bridal Bliss",
        price: "₹45,000",
        savings: "Save 30%",
        desc: "Complete 3-month preparation journey for the bride-to-be.",
        features: [
            "Trial Hair & HD Makeup",
            "3x Pre-wedding Facials",
            "Full Body Polish & Wrap",
            "Wedding Day Styling",
            "Bridal Party Discount (10%)"
        ],
        highlight: false
    }
]

export default function PricingPage() {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream">

            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-20">
                    <span className="uppercase tracking-[0.3em] font-semibold text-xs text-gold mb-4 block">Investment In Self</span>
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Pricing & Packages</h1>
                    <p className="max-w-2xl mx-auto text-lg opacity-70">Transparent, premium pricing for unparalleled service quality.</p>
                </div>

                {/* 3D Packages Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
                    {packages.map((pkg, i) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className={`h-[600px] perspective-[1000px] ${pkg.highlight ? "md:-translate-y-8" : ""}`}
                        >
                            <TiltCard className="w-full h-full">
                                <div className={`w-full h-full rounded-3xl p-8 flex flex-col relative border ${pkg.highlight ? "bg-deep-black text-white border-gold shadow-[0_0_30px_rgba(212,175,135,0.3)]" : "bg-white dark:bg-white/5 border-black/10 dark:border-white/10"}`}>

                                    {pkg.highlight && (
                                        <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-gold text-deep-black px-4 py-1 rounded-full text-xs uppercase tracking-widest font-semibold">
                                            Most Popular
                                        </div>
                                    )}

                                    <div className="mb-4">
                                        <span className="text-gold font-semibold text-sm tracking-uppercase uppercase mb-2 block">{pkg.savings}</span>
                                        <h3 className={`font-serif text-3xl mb-2 ${pkg.highlight ? "text-white" : ""}`}>{pkg.name}</h3>
                                        <p className={`text-sm ${pkg.highlight ? "text-white/60" : "opacity-60"}`}>{pkg.desc}</p>
                                    </div>

                                    <div className="my-8">
                                        <span className={`font-serif text-5xl ${pkg.highlight ? "text-gold" : "text-gold"}`}>{pkg.price}</span>
                                    </div>

                                    <div className="flex-grow space-y-4">
                                        {pkg.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-start gap-3">
                                                <Check size={18} className="text-gold shrink-0 mt-0.5" />
                                                <span className={`text-sm ${pkg.highlight ? "text-white/80" : "opacity-80"}`}>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8">
                                        <Link
                                            href="/booking"
                                            className={`block w-full py-4 rounded-full text-center uppercase tracking-widest text-xs font-semibold transition-all ${pkg.highlight
                                                    ? "bg-gold text-deep-black hover:bg-white"
                                                    : "border border-gold text-gold hover:bg-gold hover:text-deep-black"
                                                }`}
                                        >
                                            Select Package
                                        </Link>
                                    </div>

                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>

                {/* A La Carte Menu Outline */}
                <div className="max-w-4xl mx-auto bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-8 md:p-16 shadow-xl">
                    <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">A La Carte Services</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                category: "Hair & Styling", items: [
                                    { name: "Women's Cut & Finish", price: "from ₹2,500" },
                                    { name: "Root Touch-up", price: "from ₹3,000" },
                                    { name: "Full Balayage", price: "from ₹8,500" },
                                    { name: "Keratin Ritual", price: "from ₹6,000" },
                                ]
                            },
                            {
                                category: "Skincare", items: [
                                    { name: "Signature Facial", price: "₹3,500" },
                                    { name: "Hydrafacial MD", price: "₹5,500" },
                                    { name: "Chemical Peel", price: "from ₹4,000" },
                                    { name: "Dermaplaning", price: "₹2,500" },
                                ]
                            }
                        ].map(section => (
                            <div key={section.category}>
                                <h3 className="text-gold font-serif text-2xl mb-6 border-b border-gold/20 pb-2">{section.category}</h3>
                                <ul className="space-y-4">
                                    {section.items.map((item, idx) => (
                                        <li key={idx} className="flex justify-between items-end border-b border-black/5 dark:border-white/5 pb-2">
                                            <span className="opacity-80">{item.name}</span>
                                            <span className="font-serif text-lg">{item.price}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center pt-8 border-t border-black/10 dark:border-white/10">
                        <Link href="/services" className="text-gold uppercase tracking-widest text-sm font-semibold hover:underline">
                            Explore Full Service Menu
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    )
}
