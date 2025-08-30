import Container from "@/components/ui/Container";
import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark border-t border-white/10">
            {/* Основной футер */}
            <Container className="py-32">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4">
                    {/* Левая колонка - Логотип и описание */}
                    <div className="md:col-span-4 space-y-4">
                        <Link href="/" className="inline-block">
                            <h3 className="text-2xl font-semibold text-light">Arkitect</h3>
                        </Link>
                        <p className="text-grayText text-sm leading-relaxed max-w-xs">
                            Creating innovative architectural solutions that inspire and transform spaces.
                        </p>
                    </div>

                    {/* Центральные колонки - Навигация */}
                    <div className="md:col-span-2 md:col-start-6">
                        <h4 className="text-light font-medium mb-4 text-sm">Company</h4>
                        <nav className="flex flex-col gap-3">
                            <Link href="/about" className="text-grayText hover:text-light text-sm transition-colors">
                                About
                            </Link>
                            <Link href="/services" className="text-grayText hover:text-light text-sm transition-colors">
                                Services
                            </Link>
                            <Link href="/projects" className="text-grayText hover:text-light text-sm transition-colors">
                                Projects
                            </Link>
                            <Link href="/team" className="text-grayText hover:text-light text-sm transition-colors">
                                Team
                            </Link>
                        </nav>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-light font-medium mb-4 text-sm">Resources</h4>
                        <nav className="flex flex-col gap-3">
                            <Link href="/blog" className="text-grayText hover:text-light text-sm transition-colors">
                                Blog
                            </Link>
                            <Link href="/case-studies" className="text-grayText hover:text-light text-sm transition-colors">
                                Case Studies
                            </Link>
                            <Link href="/gallery" className="text-grayText hover:text-light text-sm transition-colors">
                                Gallery
                            </Link>
                            <Link href="/faq" className="text-grayText hover:text-light text-sm transition-colors">
                                FAQ
                            </Link>
                        </nav>
                    </div>

                    {/* Правая колонка - Контакты */}
                    <div className="md:col-span-3 md:col-start-10">
                        <h4 className="text-light font-medium mb-4 text-sm">Contact</h4>
                        <div className="space-y-3">
                            <p className="text-grayText text-sm">
                                123 Architecture Ave<br />
                                New York, NY 10001
                            </p>
                            <div className="space-y-2">
                                <a href="tel:+1234567890" className="block text-grayText hover:text-light text-sm transition-colors">
                                    +1 (234) 567-890
                                </a>
                                <a href="mailto:info@arkitect.com" className="block text-grayText hover:text-light text-sm transition-colors">
                                    info@arkitect.com
                                </a>
                            </div>
                        </div>

                        {/* Социальные сети */}
                        <div className="flex gap-4 mt-6">
                            <a
                                href="#"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                aria-label="Facebook"
                            >
                                <svg className="w-4 h-4 text-light" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                aria-label="Twitter"
                            >
                                <svg className="w-4 h-4 text-light" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-4 h-4 text-light" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                aria-label="Instagram"
                            >
                                <svg className="w-4 h-4 text-light" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </Container>

            {/* Нижняя часть с копирайтом */}
            <div className="border-t border-white/10">
                <Container className="py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-grayText text-xs">
                            © {currentYear} Arkitect. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link href="/privacy" className="text-grayText hover:text-light text-xs transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-grayText hover:text-light text-xs transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </Container>
            </div>
        </footer>
    );
}