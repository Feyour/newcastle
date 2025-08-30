import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import Projects from "@/components/sections/Projects";
import Team from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";
import History from "@/components/sections/History";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
    return (
        <main>
            <Hero />
            <AboutSection />
            <Projects />
            <ServicesSection />
            <Team />
            <History />
            <Contact />
        </main>
    );
}
