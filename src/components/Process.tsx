'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const STEPS = [
    { number: "01", title: "Discovery", desc: "Unearthing the core of your brand." },
    { number: "02", title: "Strategy", desc: "Defining the path to market dominance." },
    { number: "03", title: "Design", desc: "Crafting the visual language of success." },
    { number: "04", title: "Develop", desc: "Building scalable, high-performance capability." },
    { number: "05", title: "Launch", desc: "Deploying to the world with precision." }
];

export default function Process() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    return (
        <section ref={containerRef} className="py-32 bg-neutral-950 text-neutral-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-12">
                <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-24 text-center">The Process</h2>

                <div className="flex flex-col gap-4">
                    {STEPS.map((step, i) => (
                        <ProcessStep key={i} step={step} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProcessStep({ step, index }: { step: any, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col md:flex-row items-baseline md:items-center py-8 border-t border-neutral-900 hover:bg-neutral-900/30 transition-colors px-4"
        >
            <span className="text-sm font-mono text-neutral-500 mr-8 md:mr-24 mb-2 md:mb-0">
                ( {step.number} )
            </span>
            <h3 className="text-2xl md:text-4xl font-medium text-white flex-1">{step.title}</h3>
            <p className="text-neutral-500 md:text-right max-w-sm ml-auto font-light">
                {step.desc}
            </p>
        </motion.div>
    );
}
