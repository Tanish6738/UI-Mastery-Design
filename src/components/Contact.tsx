'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';

export default function Contact() {
    return (
        <section className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between pt-32 pb-12 px-4 md:px-12 border-t border-neutral-900">
            <div className="flex-1 flex flex-col justify-center items-center text-center">
                <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-neutral-600 bg-clip-text text-transparent">
                    Let's Talk
                </h2>
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                    <a href="mailto:hello@vantage.design" className="inline-flex items-center gap-4 text-2xl md:text-4xl px-8 py-4 rounded-full border border-neutral-800 hover:bg-white hover:text-black transition-colors duration-300">
                        <Mail className="w-6 h-6 md:w-8 md:h-8" />
                        <span>hello@vantage.design</span>
                    </a>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-neutral-900 pt-12">
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-2xl font-bold mb-4">VANTAGE</h3>
                </div>
                <div>
                    <h4 className="text-neutral-500 mb-4 uppercase text-xs tracking-widest">Socials</h4>
                    <ul className="space-y-2">
                        {["Instagram", "Twitter", "LinkedIn", "Awwwards"].map(social => (
                            <li key={social}>
                                <a href="#" className="flex items-center gap-2 hover:text-white text-neutral-400 transition-colors group">
                                    {social} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="text-neutral-500 mb-4 uppercase text-xs tracking-widest">Office</h4>
                    <address className="not-italic text-neutral-400">
                        123 Innovation Dr.<br />
                        San Francisco, CA<br />
                        94103
                    </address>
                </div>
            </div>

            <div className="text-center mt-24 text-neutral-600 text-sm">
                © 2025 VANTAGE Agency. All rights reserved.
            </div>
        </section>
    );
}
