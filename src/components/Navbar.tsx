'use client';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <>
            <motion.nav
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
            >
                <div className="pointer-events-auto bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-full px-6 py-3 flex items-center gap-12 shadow-2xl">
                    <a href="#" className="text-xl font-bold tracking-tighter text-white">
                        VANTAGE
                    </a>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
                        {["Work", "Studio", "Services", "Journal"].map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:block">
                        <a href="#contact" className="px-5 py-2 rounded-full bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors">
                            Let's Talk
                        </a>
                    </div>

                    <button
                        className="md:hidden text-white"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] bg-neutral-950 flex flex-col items-center justify-center"
                >
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        className="absolute top-8 right-8 text-white p-2 border border-neutral-800 rounded-full"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div className="flex flex-col gap-8 text-center">
                        {["Work", "Studio", "Services", "Journal", "Contact"].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-4xl font-light text-white hover:text-neutral-400 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </motion.div>
            )}
        </>
    );
}
