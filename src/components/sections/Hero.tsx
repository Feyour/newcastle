import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function Hero() {
    return (
        <Section
            fullWidth
            className="relative h-[200vh] flex items-center justify-center bg-dark w-full pt-1"
        >
            {/* Внешний контейнер без overflow-hidden */}
            <div className="relative w-full h-[calc(200vh-2rem)] max-w-[1875px] mx-auto rounded-t-[100px]">
                {/* Только картинка в overflow-hidden */}
                <div className="relative w-full h-full rounded-t-[100px] overflow-hidden">
                    <Image
                        src="/images/hero.webp"
                        alt="Hero background"
                        fill
                        priority
                        className="object-cover"
                    />
                    {/* Градиент-оверлей */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/70" />

                </div>
            </div>

            {/* Контент */}
            <div className="absolute inset-0 pt-1 flex items-center justify-center">
                <Container className="relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-white/80 text-sm md:text-base font-light tracking-[0.3em] uppercase mb-6">
                            Architecture Studio
                        </p>

                        <h1 className="text-white">
                            <span className="block text-5xl md:text-7xl lg:text-8xl font-light leading-[0.9] tracking-tight">
                                Innovative
                            </span>
                            <span className="block text-5xl md:text-7xl lg:text-8xl font-light leading-[0.9] tracking-tight mt-2">
                                Architecture
                            </span>
                        </h1>

                        <p className="mt-8 text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto leading-relaxed">
                            Creating spaces that inspire and transform the way we live,
                            work, and interact with our environment
                        </p>

                        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                            <Button
                                size="lg"
                                className="bg-white text-black hover:bg-white/90 min-w-[180px] h-14 text-base font-normal tracking-wide"
                            >
                                Get in Touch
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-white text-white hover:bg-white hover:text-black min-w-[180px] h-14 text-base font-normal tracking-wide transition-all"
                            >
                                View Projects
                            </Button>
                        </div>
                    </div>
                </Container>
            </div>
        </Section>
    );
}
