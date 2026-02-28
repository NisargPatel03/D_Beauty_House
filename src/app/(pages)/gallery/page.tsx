"use client"
import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

const filters = ["All", "Hair", "Makeup", "Skincare", "Bridal"]

const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800", category: "Hair", alt: "Balayage Transformation" },
    { id: 2, src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800", category: "Makeup", alt: "Bridal Glamour" },
    { id: 3, src: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=800", category: "Skincare", alt: "Radiant Skin Treatment" },
    { id: 4, src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800", category: "Hair", alt: "Precision Cut" },
    { id: 5, src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800", category: "Bridal", alt: "Wedding Look" },
    { id: 6, src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800", category: "Makeup", alt: "Editorial Makeup" },
    { id: 7, src: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800", category: "Skincare", alt: "Hydrafacial Glow" },
]

function BeforeAfterSlider() {
    const [sliderPos, setSliderPos] = useState(50)
    const containerRef = useRef<HTMLDivElement>(null)

    const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!containerRef.current) return
        const rect = containerRef.current.getBoundingClientRect()
        let clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX

        // Calculate percentage
        let x = ((clientX - rect.left) / rect.width) * 100
        x = Math.max(0, Math.min(x, 100)) // clamp between 0 and 100
        setSliderPos(x)
    }

    return (
        <div className="my-24 w-full max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="font-serif text-4xl md:text-5xl text-gold mb-4">The D'Beauty Transformation</h2>
                <p className="text-black/60 dark:text-white/60">Slide to reveal the stunning difference.</p>
            </div>

            <div
                ref={containerRef}
                className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-3xl overflow-hidden cursor-ew-resize shadow-2xl group"
                onMouseMove={handleMove}
                onTouchMove={handleMove}
            >
                {/* After Image (Background) */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1600"
                        alt="After transformation"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-deep-black/80 text-gold px-4 py-1 rounded-full text-sm tracking-widest uppercase backdrop-blur-sm z-0">
                        After
                    </div>
                </div>

                {/* Before Image (Foreground, clipped) */}
                <div
                    className="absolute inset-0 z-10 overflow-hidden"
                    style={{ width: `${sliderPos}%` }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=1600"
                        alt="Before transformation"
                        className="absolute inset-0 w-full h-full object-cover max-w-none"
                        style={{ width: '100vw' }} // Ensure image doesn't scale with wrapper
                    />
                    {/* Use CSS technique for before picture so it doesn't move weirdly */}
                    <div className="absolute top-4 left-4 bg-white/80 text-deep-black px-4 py-1 rounded-full text-sm tracking-widest uppercase backdrop-blur-sm">
                        Before
                    </div>
                </div>

                {/* Slider Handle */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                    style={{ left: `${sliderPos}%` }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-deep-black">
                            <path d="M15 18l6-6-6-6M9 18l-6-6 6-6" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function GalleryPage() {
    const [activeFilter, setActiveFilter] = useState("All")
    const [selectedImage, setSelectedImage] = useState<string | null>(null)

    const filteredImages = activeFilter === "All"
        ? galleryImages
        : galleryImages.filter(img => img.category === activeFilter)

    return (
        <div className="min-h-screen pt-32 pb-24 bg-soft-cream dark:bg-deep-black transition-colors text-deep-black dark:text-soft-cream">

            {/* Hero */}
            <div className="container mx-auto px-4 text-center mb-16">
                <h1 className="font-serif text-5xl md:text-7xl mb-6">Our <span className="text-gold italic">Gallery</span></h1>
                <p className="max-w-2xl mx-auto text-lg opacity-70">A visual journey through our artistry, showcasing true elegance and crafted perfection.</p>
            </div>

            {/* Before/After Section */}
            <BeforeAfterSlider />

            <div className="container mx-auto px-4 max-w-7xl mt-32">
                <div className="text-center mb-12">
                    <h2 className="font-serif text-4xl text-gold mb-8">The Portfolio</h2>

                    {/* Filters */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {filters.map(f => (
                            <button
                                key={f}
                                onClick={() => setActiveFilter(f)}
                                className={`px-8 py-2 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${activeFilter === f
                                        ? "bg-gold text-deep-black font-semibold shadow-[0_0_15px_rgba(212,175,135,0.4)]"
                                        : "border border-black/10 dark:border-white/10 hover:border-gold/50"
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Masonry Grid Simulation (Columns approach) */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    <AnimatePresence mode="popLayout">
                        {filteredImages.map((img) => (
                            <motion.div
                                key={img.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5 }}
                                className="relative break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer"
                                onClick={() => setSelectedImage(img.src)}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="block text-gold text-sm tracking-widest uppercase mb-2">{img.category}</span>
                                        <h3 className="text-white font-serif text-xl px-4">{img.alt}</h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-deep-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative max-w-5xl w-full max-h-[90vh]"
                        >
                            <button
                                className="absolute -top-12 right-0 text-white hover:text-gold transition-colors text-lg uppercase tracking-widest"
                                onClick={() => setSelectedImage(null)}
                            >
                                Close (Esc)
                            </button>
                            <img
                                src={selectedImage}
                                alt="Enlarged gallery photo"
                                className="w-full h-full object-contain mx-auto rounded-lg shadow-2xl"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    )
}
