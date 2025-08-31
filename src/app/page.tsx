import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import Projects from "@/components/sections/Projects";
import Team from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";
import History from "@/components/sections/History";

export default function HomePage() {
    return (
        <main className="relative bg-[rgb(25,25,25)]">
            <div className="relative z-10">
                <Hero />
                <AboutSection />
                <Projects />
                <ServicesSection />
                <Team />
                <History />
                <Contact />
            </div>
            <div className="h-[800px] bg-[rgb(25,25,25)]" aria-hidden="true"></div>
        </main>
    );
}