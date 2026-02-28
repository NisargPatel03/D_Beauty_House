"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
    {
        category: "Preparation & Booking",
        questions: [
            { q: "How should I prepare for a facial treatment?", a: "Please arrive with a clean face if possible. Discontinue the use of retinols or strong exfoliating acids 3 days prior. For advanced treatments, avoid sun exposure." },
            { q: "What is your cancellation policy?", a: "We require a 24-hour notice for any cancellations or rescheduling. Cancellations within 24 hours will incur a 50% charge of the reserved service amount." },
            { q: "Do you offer consultations before booking?", a: "Absolutely. We offer complimentary 15-minute consultations for all major services including bridal, advanced coloring, and medical aesthetics." }
        ]
    },
    {
        category: "Treatments & Services",
        questions: [
            { q: "How long does a Balayage session take?", a: "A full balayage transformation typically takes between 3 to 4.5 hours depending on your hair length, density, and desired lift." },
            { q: "Are your skincare products organic?", a: "We use a curated mix of medical-grade and high-efficacy botanical products. While not strictly 100% organic, they are all cruelty-free, clean, and highly active." },
            { q: "How long do gel extensions last?", a: "With proper care, our premium builder gel extensions typically last 3 to 4 weeks before requiring a fill." }
        ]
    },
    {
        category: "Bridal Services",
        questions: [
            { q: "How far in advance should I book my bridal package?", a: "We recommend booking bridal services at least 3-6 months in advance to ensure availability on your special day." },
            { q: "Is a makeup trial mandatory for brides?", a: "While not mandatory, we highly recommend a trial 4-6 weeks before the wedding. It is included in our Bridal Mastery package." }
        ]
    }
]

export default function FAQPage() {
    const [openId, setOpenId] = useState<string | null>("cat-0-q-0")

    const toggleOpen = (id: string) => {
        setOpenId(openId === id ? null : id)
    }

    return (
        <div className="min-h-screen pt-32 pb-24 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream">
            <div className="container mx-auto px-4 max-w-4xl">

                <div className="text-center mb-16">
                    <span className="uppercase tracking-[0.3em] font-semibold text-xs text-gold mb-4 block">Knowledge Base</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-6">Frequently Asked Questions</h1>
                    <p className="opacity-70 text-lg max-w-2xl mx-auto">Everything you need to know about preparing for your appointments, our policies, and what to expect from our services.</p>
                </div>

                <div className="space-y-12">
                    {faqs.map((category, catIdx) => (
                        <div key={category.category} className="bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-6 md:p-10 shadow-lg">
                            <h2 className="font-serif text-3xl text-gold mb-8">{category.category}</h2>

                            <div className="space-y-4">
                                {category.questions.map((item, qIdx) => {
                                    const id = `cat-${catIdx}-q-${qIdx}`
                                    const isOpen = openId === id

                                    return (
                                        <div
                                            key={id}
                                            className={`border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden transition-colors ${isOpen ? 'bg-white dark:bg-white/10 shadow-md' : 'bg-transparent hover:bg-black/5 dark:hover:bg-white/5'}`}
                                        >
                                            <button
                                                onClick={() => toggleOpen(id)}
                                                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                                                aria-expanded={isOpen}
                                            >
                                                <span className={`font-serif text-xl transition-colors ${isOpen ? 'text-gold' : 'text-deep-black dark:text-soft-cream'}`}>
                                                    {item.q}
                                                </span>
                                                <motion.div
                                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    className={`shrink-0 ${isOpen ? "text-gold" : "opacity-50"}`}
                                                >
                                                    <ChevronDown size={20} />
                                                </motion.div>
                                            </button>

                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                                                    >
                                                        <div className="px-6 pb-6 pt-2 text-black/70 dark:text-white/70 leading-relaxed font-light">
                                                            {item.a}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <p className="mb-6 opacity-70">Still have questions?</p>
                    <a href="/contact" className="inline-block px-8 py-3 bg-gold text-deep-black rounded-full uppercase tracking-wider font-semibold text-sm hover:bg-white transition-colors">
                        Contact Us Directly
                    </a>
                </div>

            </div>
        </div>
    )
}
