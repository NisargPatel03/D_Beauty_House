"use client"
import Link from "next/link"
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-deep-black text-soft-cream pt-20 pb-10 mt-20">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <h3 className="font-serif text-3xl text-gold">D'Beauty House</h3>
                        <p className="text-white/70 max-w-sm leading-relaxed">
                            Experience the pinnacle of luxury and wellness. Where timeless beauty begins and your transformation is celebrated.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-xl mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Services', 'About Us', 'Gallery', 'Pricing', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link href={`/${link.toLowerCase().replace(' ', '-')}`} className="text-white/70 hover:text-gold transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-xl mb-6 text-white">Contact</h4>
                        <ul className="space-y-4 text-white/70">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-gold shrink-0 mt-1" />
                                <span>123 Luxury Avenue, Alkapuri<br />Vadodara, Gujarat 390007</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-gold shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-gold shrink-0" />
                                <span>hello@dbeautyhouse.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-xl mb-6 text-white">Newsletter</h4>
                        <p className="text-white/70 mb-4">Subscribe for exclusive offers and beauty tips.</p>
                        <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 rounded-full px-4 py-2 w-full focus:outline-none focus:border-gold transition-colors text-white"
                                suppressHydrationWarning
                            />
                            <button type="submit" className="bg-gold text-deep-black rounded-full px-6 py-2 font-semibold hover:bg-white transition-colors" suppressHydrationWarning>
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-white/50 text-sm">
                    <p>&copy; {new Date().getFullYear()} D'Beauty House. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
