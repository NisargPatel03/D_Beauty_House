"use client"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream relative overflow-hidden">

            {/* Background 3D decorative blur */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
            <div className="absolute bottom-0 left-[-200px] w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-20">
                    <span className="uppercase tracking-[0.3em] font-semibold text-xs text-gold mb-4 block">Get In Touch</span>
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Concierge & Contact</h1>
                    <p className="max-w-2xl mx-auto text-lg opacity-70 font-light">We are here to assist you with bookings, consultations, or any inquiries regarding our luxury services.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Details */}
                    <div className="space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-lg"
                        >
                            <h2 className="font-serif text-3xl mb-8 border-b border-black/10 dark:border-white/10 pb-4">The Salon</h2>

                            <ul className="space-y-8">
                                <li className="flex gap-4 items-start group">
                                    <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-deep-black transition-colors shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h3 className="uppercase tracking-widest text-xs font-semibold mb-1 opacity-60">Location</h3>
                                        <p className="font-serif text-lg">123 Luxury Avenue, Alkapuri<br />Vadodara, Gujarat 390007</p>
                                    </div>
                                </li>

                                <li className="flex gap-4 items-start group">
                                    <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-deep-black transition-colors shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <h3 className="uppercase tracking-widest text-xs font-semibold mb-1 opacity-60">Reservations</h3>
                                        <p className="font-serif text-lg">+91 98765 43210</p>
                                    </div>
                                </li>

                                <li className="flex gap-4 items-start group">
                                    <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-deep-black transition-colors shrink-0">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <h3 className="uppercase tracking-widest text-xs font-semibold mb-1 opacity-60">Direct Email</h3>
                                        <p className="font-serif text-lg">hello@dbeautyhouse.com</p>
                                    </div>
                                </li>

                                <li className="flex gap-4 items-start group">
                                    <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-deep-black transition-colors shrink-0">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <h3 className="uppercase tracking-widest text-xs font-semibold mb-1 opacity-60">Opening Hours</h3>
                                        <p className="font-serif text-lg">Mon - Sat: 10:00 AM - 8:00 PM<br /><span className="text-gold italic">Sunday: Strictly by Appointment</span></p>
                                    </div>
                                </li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* Contact Form with 3D Effect fields */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form className="bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl" onSubmit={(e) => e.preventDefault()}>
                            <h2 className="font-serif text-3xl mb-8">Send an Inquiry</h2>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest opacity-60 font-semibold">Full Name</label>
                                    <input type="text" className="w-full bg-soft-cream dark:bg-deep-black border-2 border-transparent focus:border-gold rounded-xl px-4 py-4 outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_15px_rgba(212,175,135,0.2)] focus:-translate-y-1" placeholder="Jane Doe" required />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest opacity-60 font-semibold">Email</label>
                                        <input type="email" className="w-full bg-soft-cream dark:bg-deep-black border-2 border-transparent focus:border-gold rounded-xl px-4 py-4 outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_15px_rgba(212,175,135,0.2)] focus:-translate-y-1" placeholder="jane@example.com" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest opacity-60 font-semibold">Phone</label>
                                        <input type="tel" className="w-full bg-soft-cream dark:bg-deep-black border-2 border-transparent focus:border-gold rounded-xl px-4 py-4 outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_15px_rgba(212,175,135,0.2)] focus:-translate-y-1" placeholder="+91" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest opacity-60 font-semibold">Message</label>
                                    <textarea rows={5} className="w-full bg-soft-cream dark:bg-deep-black border-2 border-transparent focus:border-gold rounded-xl px-4 py-4 outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_15px_rgba(212,175,135,0.2)] focus:-translate-y-1 resize-none" placeholder="How can we assist you?" required></textarea>
                                </div>

                                <button type="submit" className="w-full py-4 bg-gold text-deep-black font-semibold rounded-xl uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:shadow-[0_0_20px_rgba(212,175,135,0.4)] transition-all hover:-translate-y-1">
                                    Send Message
                                    <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>

                {/* Map - Placeholder with generic iframe for Vadodara */}
                <div className="mt-20 rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl h-[400px]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d118106.71618641473!2d73.103046!3d22.3220425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0xac39d3bfe1473fb8!2sVadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: "grayscale(1) contrast(1.2)" }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

            </div>
        </div>
    )
}
