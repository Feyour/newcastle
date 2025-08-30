"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Twitter, Facebook, Instagram } from "lucide-react";

const team = [
    {
        name: "Marvin McKinney",
        role: "CEO",
        image: "/images/team/ceo.jpg",
        social: {
            twitter: "#",
            facebook: "#",
            instagram: "#"
        }
    },
    {
        name: "Albert Flores",
        role: "ARCHITECT",
        image: "/images/team/architect.jpg",
        social: {
            twitter: "#",
            facebook: "#",
            instagram: "#"
        }
    },
    {
        name: "Bessie Cooper",
        role: "INTERIOR DESIGN",
        image: "/images/team/interior.jpg",
        social: {
            twitter: "#",
            facebook: "#",
            instagram: "#"
        }
    }
];

export default function TeamSection() {
    return (
        <Section
            id="team"
            fullWidth
            className="bg-black w-full shadow-none"
        >
            <div className="relative w-full max-w-[1875px] mx-auto bg-white shadow-none border-0">
                <Container className="py-20 md:py-24">
                    {/* Минималистичный список команды */}
                    <div className="space-y-0">
                        {team.map((member, index) => (
                            <div key={index}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1
                                    }}
                                    viewport={{ once: true }}
                                    className="flex items-center justify-between py-10 md:py-12"
                                >
                                    <div className="flex items-center gap-8 md:gap-12">
                                        {/* Фото */}
                                        <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-gray-100">
                                            <Image
                                                src={member.image}
                                                alt={member.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        {/* Имя */}
                                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-black">
                                            {member.name}
                                        </h3>
                                    </div>

                                    {/* Правая часть - должность и соцсети */}
                                    <div className="flex items-center gap-8 md:gap-12 lg:gap-16">
                                        {/* Должность */}
                                        <p className="hidden md:block text-sm font-medium text-gray-500 tracking-[0.2em] uppercase">
                                            {member.role}
                                        </p>

                                        {/* Социальные иконки */}
                                        <div className="flex items-center gap-4 md:gap-6">
                                            <a
                                                href={member.social.twitter}
                                                className="text-black hover:text-gray-600 transition-colors duration-300"
                                                aria-label="Twitter"
                                            >
                                                <Twitter className="w-5 h-5" />
                                            </a>
                                            <a
                                                href={member.social.facebook}
                                                className="text-black hover:text-gray-600 transition-colors duration-300"
                                                aria-label="Facebook"
                                            >
                                                <Facebook className="w-5 h-5" />
                                            </a>
                                            <a
                                                href={member.social.instagram}
                                                className="text-black hover:text-gray-600 transition-colors duration-300"
                                                aria-label="Instagram"
                                            >
                                                <Instagram className="w-5 h-5" />
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Разделитель - показывается только между элементами, не после последнего */}
                                {index < team.length - 1 && (
                                    <div className="relative flex justify-center">
                                        <div className="w-[80%] h-[1px] bg-gray-200"></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </Container>
            </div>
        </Section>
    );
}