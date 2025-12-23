'use client';
import { motion, useScroll, useTransform, useMotionValue, useAnimationFrame } from 'framer-motion';
import { useRef } from 'react';

// Repeat the array to ensure seamless infinite scroll
const CLIENTS = ["GOOGLE", "NIKE", "APPLE", "AMAZON", "NETFLIX", "SPOTIFY", "ADIDAS", "SONY", "SAMSUNG", "PRADA"];
const DOUBLE_CLIENTS = [...CLIENTS, ...CLIENTS, ...CLIENTS]; // Triple it just to be safe

export default function Marquee() {
    return (
        <section className="py-24 border-y border-neutral-900 bg-neutral-950 overflow-hidden">
            <div className="relative flex overflow-x-hidden">
                <ParallaxText baseVelocity={-2}>VANTAGE PARTNERS — </ParallaxText>
            </div>
        </section>
    );
}

function ParallaxText({ children, baseVelocity = 100 }: { children: string, baseVelocity: number }) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 50,
        stiffness: 400
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
        clamp: false
    });

    const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        // Dynamic speed based on scroll velocity (optional, simplified here)
        // if (velocityFactor.get() < 0) {
        //   directionFactor.current = -1;
        // } else if (velocityFactor.get() > 0) {
        //   directionFactor.current = 1;
        // }

        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div className="parallax flex flex-nowrap whitespace-nowrap overflow-hidden">
            <motion.div className="scroller flex flex-nowrap text-5xl font-bold tracking-tighter uppercase text-neutral-700/50" style={{ x }}>
                {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="block mr-12">
                        {CLIENTS.map((client, j) => (
                            <span key={j} className="mx-8">{client}</span>
                        ))}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

// Minimal helpers
import { useSpring, useVelocity } from 'framer-motion';

function wrap(min: number, max: number, v: number) {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}
