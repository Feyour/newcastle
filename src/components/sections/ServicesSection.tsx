"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

// Компонент для анимации чисел
const AnimatedCounter = ({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = value;
            const increment = end / (duration * 60); // 60 FPS

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 1000 / 60);

            return () => clearInterval(timer);
        }
    }, [isInView, value, duration]);

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    );
};

const stats = [
    {
        value: 200,
        suffix: "+",
        label: "PROPERTIES",
        description: "Innovative architectural projects completed worldwide, from residential complexes to commercial spaces"
    },
    {
        value: 300,
        suffix: "+",
        label: "CLIENTS",
        description: "Trusted partners who chose us for their architectural vision and continue to collaborate with us"
    },
    {
        value: 100,
        suffix: "%",
        label: "HAPPY CLIENTS",
        description: "Client satisfaction rate based on project delivery, design excellence, and ongoing support"
    },
    {
        value: 900,
        suffix: "K",
        label: "FOLLOWERS",
        description: "Design enthusiasts and professionals following our architectural journey across social platforms"
    }
];

export default function StatsSection() {
    return (
        <Section
            id="stats"
            fullWidth
            className="relative w-full -mt-[120px] z-5"
        >
            <div className="relative w-full max-w-[1875px] mx-auto bg-gradient-to-b from-gray-50 to-white">
                <Container className="py-100">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
                        {/* Левая колонка - Заголовок и CTA */}
                        <motion.div
                            className="lg:col-span-4"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[0.95] tracking-tight text-black mb-8">
                                Architecture<br />
                                in Motion
                            </h2>

                            <p className="text-lg text-gray-600 font-light leading-relaxed mb-12">
                                Transforming spaces through innovative design, sustainable practices, and cutting-edge technology.
                                We create environments that inspire and endure.
                            </p>

                            <motion.a
                                href="#services"
                                className="inline-flex items-center gap-3 text-black font-medium tracking-wide group"
                                whileHover={{ x: 5 }}
                                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            >
                                <span className="text-lg">Our Services</span>
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </motion.a>
                        </motion.div>

                        {/* Правая колонка - Статистика (сетка 2x2) */}
                        <div className="lg:col-span-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-20">
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.1,
                                            ease: [0.25, 0.1, 0.25, 1]
                                        }}
                                        viewport={{ once: true }}
                                        className="relative"
                                    >
                                        {/* Декоративная линия сверху */}
                                        <motion.div
                                            className="absolute -top-4 left-0 h-[1px] bg-gradient-to-r from-black/20 to-transparent"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "100px" }}
                                            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                                            viewport={{ once: true }}
                                        />

                                        {/* Число */}
                                        <div className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-black mb-3">
                                            <AnimatedCounter
                                                value={stat.value}
                                                suffix={stat.suffix}
                                                duration={2}
                                            />
                                        </div>

                                        {/* Лейбл */}
                                        <p className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase mb-4">
                                            {stat.label}
                                        </p>

                                        {/* Описание */}
                                        <p className="text-base text-gray-600 font-light leading-relaxed">
                                            {stat.description}
                                        </p>

                                        {/* Декоративный элемент */}
                                        {index % 2 === 0 && (
                                            <motion.div
                                                className="absolute -right-8 top-1/2 -translate-y-1/2 w-[1px] h-20 bg-gradient-to-b from-transparent via-gray-200 to-transparent hidden sm:block"
                                                initial={{ opacity: 0 }}
                                                whileInView={{ opacity: 1 }}
                                                transition={{ duration: 0.8, delay: 0.5 }}
                                                viewport={{ once: true }}
                                            />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Декоративные элементы */}
                    <motion.div
                        className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-50/50 to-purple-50/50 rounded-full blur-3xl pointer-events-none"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 0.3, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        viewport={{ once: true }}
                    />

                    <motion.div
                        className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-green-50/50 to-yellow-50/50 rounded-full blur-3xl pointer-events-none"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 0.3, scale: 1 }}
                        transition={{ duration: 1.5, delay: 0.3 }}
                        viewport={{ once: true }}
                    />

                    {/* Нижний разделитель */}
                    <motion.div
                        className="mt-32 pt-20 border-t border-gray-100"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                            <div>
                                <p className="text-sm text-gray-400 font-light tracking-[0.2em] uppercase mb-2">
                                    Since 2010
                                </p>
                                <p className="text-lg text-gray-600 font-light">
                                    14 years of architectural excellence
                                </p>
                            </div>

                            <div className="flex gap-12">
                                <div className="text-center">
                                    <p className="text-2xl font-light text-black mb-1">25</p>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider">Countries</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-light text-black mb-1">50+</p>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider">Awards</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-light text-black mb-1">120</p>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider">Team Members</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </Container>
            </div>
        </Section>
    );
}