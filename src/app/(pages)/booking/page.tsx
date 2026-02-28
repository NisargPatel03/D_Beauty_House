"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Calendar from "react-calendar"
import Link from "next/link"
// import 'react-calendar/dist/Calendar.css'; // We'll custom style it

const steps = ["Service", "Schedule", "Stylist", "Details", "Confirm"]

const services = [
    { id: 1, name: "Signature Balayage", duration: "120 min", price: "₹8,500" },
    { id: 2, name: "Hydrafacial MD", duration: "45 min", price: "₹5,500" },
    { id: 3, name: "Aromatherapy Massage", duration: "60 min", price: "₹3,500" },
]

const stylists = [
    { id: 1, name: "Elena V.", role: "Master Colorist", img: "https://i.pravatar.cc/150?img=44" },
    { id: 2, name: "Dr. Aditi S.", role: "Aesthetician", img: "https://i.pravatar.cc/150?img=41" },
    { id: 3, name: "Sarah M.", role: "Holistic Therapist", img: "https://i.pravatar.cc/150?img=47" },
]

const times = ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"]

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(0)

    const [formData, setFormData] = useState({
        serviceId: null as number | null,
        date: new Date(),
        time: null as string | null,
        stylistId: null as number | null,
        name: "",
        email: "",
        phone: "",
        notes: ""
    })

    const handleNext = () => {
        if (currentStep < steps.length - 1) setCurrentStep(curr => curr + 1)
    }

    const handleBack = () => {
        if (currentStep > 0) setCurrentStep(curr => curr - 1)
    }

    const isStepValid = () => {
        if (currentStep === 0) return formData.serviceId !== null
        if (currentStep === 1) return formData.date !== null && formData.time !== null
        if (currentStep === 2) return formData.stylistId !== null
        if (currentStep === 3) return formData.name.length > 2 && formData.phone.length > 5
        return true
    }

    const renderStep = () => {
        switch (currentStep) {
            case 0: // Service
                return (
                    <div className="space-y-4">
                        <h2 className="font-serif text-3xl text-gold mb-6">Select a Service</h2>
                        {services.map(s => (
                            <button
                                key={s.id}
                                onClick={() => setFormData({ ...formData, serviceId: s.id })}
                                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex justify-between items-center ${formData.serviceId === s.id
                                    ? "border-gold bg-gold/10"
                                    : "border-black/10 dark:border-white/10 hover:border-gold/50"
                                    }`}
                            >
                                <div>
                                    <h3 className="font-serif text-xl">{s.name}</h3>
                                    <p className="text-black/60 dark:text-white/60 text-sm mt-1">{s.duration}</p>
                                </div>
                                <span className="font-serif text-gold text-lg">{s.price}</span>
                            </button>
                        ))}
                    </div>
                )
            case 1: // Schedule
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                            <h2 className="font-serif text-3xl text-gold mb-6">Select Date</h2>
                            <div className="p-4 bg-white dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10">
                                <style>{`
                  .react-calendar { width: 100%; border: none; background: transparent; font-family: inherit; }
                  .react-calendar__navigation button { font-family: var(--font-serif); font-size: 1.25rem; min-width: 44px; background: none; color: inherit; border: none; cursor: pointer; }
                  .react-calendar__month-view__weekdays { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; opacity: 0.6; }
                  .react-calendar__tile { padding: 1em 0.5em; background: none; border: none; cursor: pointer; border-radius: 50%; font-size: 1rem; color: inherit; }
                  .react-calendar__tile--now { background: rgba(212,175,135,0.2) !important; color: inherit !important; }
                  .react-calendar__tile--active { background: #D4AF87 !important; color: #1A0F08 !important; font-weight: bold; }
                  .react-calendar__tile:disabled { opacity: 0.3; cursor: not-allowed; }
                  .react-calendar__month-view__days__day--neighboringMonth { opacity: 0.3; }
                `}</style>
                                <Calendar
                                    onChange={(date) => setFormData({ ...formData, date: date as Date })}
                                    value={formData.date}
                                    minDate={new Date()}
                                    className="w-full text-deep-black dark:text-soft-cream"
                                />
                            </div>
                        </div>
                        <div>
                            <h2 className="font-serif text-3xl text-gold mb-6">Select Time</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {times.map(t => (
                                    <button
                                        key={t}
                                        onClick={() => setFormData({ ...formData, time: t })}
                                        className={`p-4 rounded-xl border text-center transition-all ${formData.time === t ? "bg-gold border-gold text-deep-black font-semibold shadow-md" : "border-black/10 dark:border-white/10 hover:border-gold/50"
                                            }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            case 2: // Stylist
                return (
                    <div>
                        <h2 className="font-serif text-3xl text-gold mb-6">Choose Specialist</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {stylists.map(s => (
                                <button
                                    key={s.id}
                                    onClick={() => setFormData({ ...formData, stylistId: s.id })}
                                    className={`relative p-6 rounded-2xl border text-center transition-all duration-300 overflow-hidden group ${formData.stylistId === s.id ? "border-gold scale-105 shadow-xl shadow-gold/20" : "border-black/10 dark:border-white/10 hover:border-gold/50"
                                        }`}
                                >
                                    {formData.stylistId === s.id && (
                                        <div className="absolute inset-0 bg-gold/5 pointer-events-none"></div>
                                    )}
                                    <img src={s.img} alt={s.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-gold/30 group-hover:border-gold transition-colors" />
                                    <h3 className="font-serif text-xl mb-1">{s.name}</h3>
                                    <p className="text-gold text-sm tracking-wider uppercase">{s.role}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )
            case 3: // Details
                return (
                    <div className="max-w-2xl mx-auto">
                        <h2 className="font-serif text-3xl text-gold mb-6 text-center">Your Details</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm tracking-wider opacity-80 uppercase">Full Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm tracking-wider opacity-80 uppercase">Phone *</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm tracking-wider opacity-80 uppercase">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm tracking-wider opacity-80 uppercase">Special Requests</label>
                                <textarea
                                    rows={4}
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    className="w-full bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none"
                                ></textarea>
                            </div>
                        </form>
                    </div>
                )
            case 4: // Confirm
                return (
                    <div className="text-center py-12">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", damping: 15, stiffness: 100 }}
                            className="w-32 h-32 mx-auto bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 border-2 border-green-500"
                        >
                            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </motion.div>
                        <h2 className="font-serif text-4xl text-gold mb-4">Booking Confirmed!</h2>
                        <p className="text-lg opacity-80 max-w-md mx-auto mb-8">
                            Thank you for choosing D'Beauty House. We have sent a confirmation email to {formData.email || 'you'}.
                        </p>
                        <div className="p-6 bg-white/50 dark:bg-white/5 border border-gold/30 rounded-2xl max-w-sm mx-auto text-left">
                            <p className="mb-2"><strong className="uppercase text-xs tracking-wide opacity-60">Service:</strong> <br />{services.find(s => s.id === formData.serviceId)?.name}</p>
                            <p className="mb-2"><strong className="uppercase text-xs tracking-wide opacity-60">Date & Time:</strong> <br />{formData.date.toLocaleDateString()} at {formData.time}</p>
                            <p><strong className="uppercase text-xs tracking-wide opacity-60">Stylist:</strong> <br />{stylists.find(s => s.id === formData.stylistId)?.name}</p>
                        </div>

                        <Link href="/" className="inline-block mt-12 px-8 py-3 bg-gold text-deep-black rounded-full uppercase tracking-wider font-semibold hover:bg-white transition-colors">
                            Return Home
                        </Link>
                    </div>
                )
        }
    }

    return (
        <div className="min-h-screen bg-soft-cream dark:bg-deep-black transition-colors pt-32 pb-24 text-deep-black dark:text-soft-cream">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Progress Timeline */}
                {currentStep < 4 && (
                    <div className="mb-16">
                        <div className="flex justify-between items-center relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-black/10 dark:bg-white/10 -z-10"></div>
                            <motion.div
                                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gold -z-10"
                                initial={{ width: "0%" }}
                                animate={{ width: `${(currentStep / (steps.length - 2)) * 100}%` }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                            ></motion.div>

                            {steps.slice(0, 4).map((step, idx) => (
                                <div key={idx} className="flex flex-col items-center gap-2">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg transition-colors duration-500 ${idx <= currentStep ? "bg-gold text-deep-black shadow-lg shadow-gold/30" : "bg-soft-cream dark:bg-deep-black border-2 border-black/20 dark:border-white/20 text-black/40 dark:text-white/40"
                                        }`}>
                                        {idx < currentStep ? "✓" : idx + 1}
                                    </div>
                                    <span className={`text-xs uppercase tracking-widest hidden md:block ${idx <= currentStep ? "text-gold font-semibold" : "opacity-40"
                                        }`}>{step}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Form Area */}
                <div className="bg-soft-cream dark:bg-deep-black border border-black/10 dark:border-white/10 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex-grow"
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    {currentStep < 4 && (
                        <div className={`flex mt-12 pt-6 border-t border-black/10 dark:border-white/10 ${currentStep > 0 ? 'justify-between' : 'justify-end'}`}>
                            {currentStep > 0 && (
                                <button
                                    onClick={handleBack}
                                    className="px-8 py-3 rounded-full border border-black/20 dark:border-white/20 uppercase text-sm tracking-wider hover:border-gold transition-colors"
                                >
                                    Back
                                </button>
                            )}
                            <button
                                onClick={handleNext}
                                disabled={!isStepValid()}
                                className={`px-8 py-3 rounded-full uppercase text-sm tracking-widest font-semibold transition-all ${isStepValid()
                                    ? "bg-gold text-deep-black hover:bg-white shadow-lg hover:shadow-xl"
                                    : "bg-black/10 dark:bg-white/10 text-black/40 dark:text-white/40 cursor-not-allowed"
                                    }`}
                            >
                                {currentStep === 3 ? "Confirm Booking" : "Continue"}
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}
