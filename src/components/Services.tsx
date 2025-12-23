'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const SERVICES = [
    {
        title: "Brand Strategy & Identity",
        description: "We distill your essence into a visual language that speaks volumes. From logo design to comprehensive brand guidelines, we build the foundation of your digital empire."
    },
    {
        title: "Web Design & UI/UX",
        description: "Immersive digital experiences that merge aesthetics with functionality. We design for emotion and engineer for conversion, creating scrolling journeys that captivate."
    },
    {
        title: "Development & Engineering",
        description: "Pixel-perfect implementation using cutting-edge technologies. Next.js, WebGL, and headless CMS mastery ensure your site is as powerful under the hood as it is beautiful on the surface."
    },
    {
        title: "Motion & Interaction",
        description: "Breathing life into static pixels. We use advanced animation libraries to create fluid, reactive interfaces that respond to every user input."
    }
];

export default function Services() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-32 px-4 md:px-12 bg-neutral-950 text-neutral-100 border-t border-neutral-900">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-sm font-light tracking-widest uppercase text-neutral-500 mb-16">Our Expertise</h2>

                <div className="flex flex-col">
                    {SERVICES.map((service, index) => (
                        <ServiceItem
                            key={index}
                            service={service}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ServiceItem({ service, isOpen, onClick }: { service: any, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="border-b border-neutral-800">
            <button
                onClick={onClick}
                className="w-full py-10 flex justify-between items-center text-left group focus:outline-none"
            >
                <span className={`text-3xl md:text-5xl font-light transition-colors duration-300 ${isOpen ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`}>
                    {service.title}
                </span>
                <span className="p-2 border border-neutral-800 rounded-full text-white transition-transform duration-300 group-hover:scale-110">
                    {isOpen ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                    >
                        <div className="pb-10 md:pr-24 text-lg md:text-xl text-neutral-400 font-light leading-relaxed max-w-3xl">
                            {service.description}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
