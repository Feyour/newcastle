"use client";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import Section from "@/components/ui/Section";

const projects = [
    {
        title: "Modern Office Design",
        category: "Commercial",
        year: "2024",
        image: "/images/projects/project1.jpg",
    },
    {
        title: "Urban Architecture",
        category: "Residential",
        year: "2023",
        image: "/images/projects/project2.jpg",
    },
    {
        title: "Luxury Villa",
        category: "Private",
        year: "2024",
        image: "/images/projects/project3.jpg",
    },
    {
        title: "Glass Building Concept",
        category: "Concept",
        year: "2023",
        image: "/images/projects/project4.jpg",
    },
];

function ProjectSlide({
                          project,
                          index,
                          total,
                          scrollYProgress,
                      }: {
    project: (typeof projects)[number];
    index: number;
    total: number;
    scrollYProgress: MotionValue;
}) {
    const start = index / total;
    const end = (index + 1) / total;

    const progress = useTransform(scrollYProgress, [start, end], [0, 1]);

    // Анимация для подъема карточки снизу
    const y = useTransform(progress, [0, 1], ["100%", "0%"]);

    return (
        <motion.div
            className="sticky top-0 h-screen w-full flex items-center justify-center"
            style={{
                y: index === 0 ? 0 : y, // первая карточка статична, остальные выезжают
                zIndex: index + 1, // каждая следующая выше
            }}
        >
            <div className="relative w-full h-screen max-w-[1875px] mx-auto rounded-t-[100px] rounded-b-[100px] overflow-hidden">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />

                {/* Overlay для читаемости */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Контент */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-4xl font-bold mb-2">{project.title}</h3>
                        <p className="text-xl opacity-90">
                            {project.category} • {project.year}
                        </p>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

export default function ProjectsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <Section fullWidth className="relative bg-dark -mt-[100px] pt-[0px] z-10">
            <div
                ref={containerRef}
                style={{ height: `${projects.length * 100}vh` }}
                className="relative"
            >
                {projects.map((project, index) => (
                    <ProjectSlide
                        key={project.title}
                        project={project}
                        index={index}
                        total={projects.length}
                        scrollYProgress={scrollYProgress}
                    />
                ))}
            </div>
        </Section>
    );
}
