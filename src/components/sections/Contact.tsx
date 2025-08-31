"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function ContactSection() {
    return (
        <Section
            id="contact"
            fullWidth
            className="relative bg-[rgb(25,25,25)]"
        >
            <div className="relative z-10 w-full max-w-[1875px] mx-auto rounded-b-[100px] overflow-hidden bg-white">
                <Container className="text-center py-50">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase mb-8">
                            CONTACT
                        </p>

                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-black mb-16 max-w-4xl mx-auto">
                            Curious what we can<br />
                            do for you?
                        </h2>

                        <motion.button
                            className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-medium tracking-wide rounded-full hover:bg-gray-800 transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-sm uppercase tracking-wider">
                                GET IN TOUCH
                            </span>
                        </motion.button>
                    </motion.div>
                </Container>
            </div>
        </Section>
    );
}
