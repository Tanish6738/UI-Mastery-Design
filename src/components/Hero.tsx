'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
                <div className="w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-3xl animate-[blob_7s_infinite] mix-blend-screen opacity-30" />
                <div className="absolute w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-3xl animate-[blob_7s_infinite_2s] mix-blend-screen opacity-30 translate-x-[20%]" />
            </div>

            <motion.div style={{ y, opacity }} className="relative z-10 flex flex-col items-center text-center px-4">
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[12vw] leading-[0.85] font-bold tracking-tighter text-white font-display mb-8 uppercase"
                    >
                        Defining
                    </motion.h1>
                </div>
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[12vw] leading-[0.85] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-neutral-100 to-neutral-600 font-display mb-12 uppercase"
                    >
                        Digital Luxury
                    </motion.h1>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <MagneticButton>
                        <span className="flex items-center gap-2 text-lg font-medium">
                            Start a Project <ArrowRight className="w-5 h-5" />
                        </span>
                    </MagneticButton>
                </motion.div>
            </motion.div>

            <div className="absolute bottom-10 left-10 text-neutral-500 text-sm font-light tracking-wide">
                BASED IN SAN FRANCISCO
            </div>
            <div className="absolute bottom-10 right-10 text-neutral-500 text-sm font-light tracking-wide">
                EST. 2025
            </div>
        </section>
    );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current!.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;
    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className="relative px-8 py-4 rounded-full border border-neutral-700 bg-neutral-900/50 hover:bg-neutral-800 transition-colors text-white overflow-hidden group"
        >
            <div className="relative z-10">{children}</div>
        </motion.button>
    );
}
