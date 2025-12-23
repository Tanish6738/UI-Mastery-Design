'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Philosophy() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <section className="min-h-screen flex items-center justify-center py-32 px-4 md:px-12 bg-neutral-950 text-neutral-100">
            <div ref={ref} className="max-w-7xl w-full">
                <div className="flex flex-col md:flex-row gap-12 md:gap-24">
                    <div className="w-full md:w-1/3">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-sm font-light tracking-widest uppercase text-neutral-500 mb-8"
                        >
                            Our Philosophy
                        </motion.h3>
                    </div>
                    <div className="w-full md:w-2/3">
                        <p className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight">
                            {["We", "don't", "just", "build", "websites.", "We", "craft", "digital", "flagships", "that", "command", "authority."].map((word, i) => (
                                <span key={i} className="inline-block overflow-hidden mr-3 md:mr-4 align-top">
                                    <motion.span
                                        className="inline-block"
                                        initial={{ y: "100%" }}
                                        animate={isInView ? { y: 0 } : {}}
                                        transition={{ duration: 0.8, delay: 0.2 + (i * 0.03), ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}
                        </p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 1, delay: 1 }}
                            className="mt-16 text-lg md:text-xl text-neutral-400 font-light max-w-2xl leading-relaxed"
                        >
                            In a digital landscape crowded with noise, we exist to give your brand a voice that cuts through. Minimalist precision meets maximalist impact.
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
