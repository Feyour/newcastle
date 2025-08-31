"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function HistorySection() {
    return (
        <Section
            id="history"
            fullWidth
            className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background картинка */}
            <div className="absolute inset-0 w-full h-full">
                <div className="relative w-full h-full max-w-[1875px] mx-auto">
                    <Image
                        src="/images/history.webp"
                        alt="Innovative Architecture"
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority
                    />
                </div>
            </div>

            <Container className="relative z-10">
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: true }}
                    >
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none text-white mb-8 tracking-wider">
                            INNOVATIVE<br />
                            DESIGN
                        </h1>

                        <motion.p
                            className="text-lg md:text-xl text-white/90 font-light leading-relaxed mb-12 max-w-lg"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            viewport={{ once: true }}
                        >
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tem.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <motion.a
                                href="#about"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium tracking-wide group hover:bg-white/20 transition-all duration-300"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="text-lg">Our Story</span>
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </motion.a>
                        </motion.div>
                    </motion.div>
                </div>
            </Container>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl pointer-events-none"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.3, scale: 1 }}
                transition={{ duration: 2 }}
                viewport={{ once: true }}
            />

            <motion.div
                className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-white/5 to-transparent rounded-full blur-3xl pointer-events-none"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.2, scale: 1 }}
                transition={{ duration: 2, delay: 0.5 }}
                viewport={{ once: true }}
            />
        </Section>
    );
}