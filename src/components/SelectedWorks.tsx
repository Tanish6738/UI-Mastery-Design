'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const PROJECTS = [
    {
        title: "AETHER",
        category: "Web Design / Development",
        year: "2024",
        image: "/project1.png"
    },
    {
        title: "WAVELAND",
        category: "Brand Identity",
        year: "2023",
        image: "/project2.png"
    },
    {
        title: "CHRONOS",
        category: "Product Design",
        year: "2024",
        image: "/project3.png"
    },
    {
        title: "NEBULA",
        category: "Art Direction",
        year: "2023",
        image: "/project4.png"
    }
];

export default function SelectedWorks() {
    return (
        <section className="py-32 px-4 md:px-12 bg-neutral-950 text-neutral-100">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-24">
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter">Selected Works</h2>
                    <span className="text-neutral-500 text-xl font-light hidden md:block">(04)</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
    const ref = useRef(null);
    const offset = index % 2 === 0 ? 0 : 100; // Stagger effect

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-10%" }}
            className={`group cursor-pointer ${index % 2 === 1 ? 'md:mt-32' : ''}`}
        >
            <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <motion.div
                    className="w-full h-full relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Grayscale to Color Image */}
                    <div className="absolute inset-0 z-10 w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out mix-blend-normal">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Color Reveal (handled by grayscale removal, but can be enhanced) */}
                </motion.div>
            </div>

            <div className="flex justify-between items-start border-t border-neutral-800 pt-6">
                <div>
                    <h3 className="text-3xl font-medium mb-2">{project.title}</h3>
                    <p className="text-neutral-500 font-light">{project.category}</p>
                </div>
                <span className="text-neutral-500 font-mono text-sm">{project.year}</span>
            </div>
        </motion.div>
    );
}
