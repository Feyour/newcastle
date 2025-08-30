import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function AboutSection() {
    return (
        <Section
            id="about"
            fullWidth
            className="relative w-full -mt-[120px] z-10" // overlap + поверх Hero
        >
            <div className="relative w-full max-w-[1875px] mx-auto rounded-t-[100px] bg-white shadow-xl">
                <Container className="py-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        {/* Левая колонка (картинка) */}
                        <div className="flex justify-center">
                            <Image
                                src="/about-placeholder.png"
                                alt="About illustration"
                                width={500}
                                height={500}
                                className="rounded-2xl shadow-lg object-cover"
                            />
                        </div>

                        {/* Правая колонка (текст) */}
                        <div>
                            <p className="text-gray-400 text-sm md:text-base font-light tracking-[0.3em] uppercase mb-6">
                                About Us
                            </p>

                            <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight text-black mb-6">
                                We design with purpose
                            </h2>

                            <p className="text-lg text-gray-600 font-light mb-4 leading-relaxed">
                                Мы создаем современные цифровые продукты, совмещая дизайн,
                                технологичность и удобство. Наша команда помогает бизнесу
                                расти и выделяться на рынке.
                            </p>
                            <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                                В работе мы придерживаемся принципов прозрачности,
                                эффективности и стремления к результату.
                            </p>

                            <Button
                                size="lg"
                                className="bg-black text-white hover:bg-black/80 min-w-[180px] h-14 text-base font-normal tracking-wide"
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </Container>
            </div>
        </Section>
    );
}
