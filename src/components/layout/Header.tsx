"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const nav = [
    { href: "#services", label: "Услуги" },
    { href: "#projects", label: "Проекты" },
    { href: "#team", label: "Команда" },
    { href: "#contact", label: "Контакты" },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Dynamic Island Header */}
            <header className="fixed top-16 left-1/2 -translate-x-1/2 z-50 transition-all duration-500">
                <div
                    className={`
                        bg-black/90 backdrop-blur-xl rounded-full
                        transition-all duration-500 ease-out
                        ${scrolled
                        ? 'px-4 py-2 shadow-2xl'
                        : 'px-6 py-3 shadow-xl'
                    }
                        ${open
                        ? 'rounded-[32px] px-8 py-4'
                        : ''
                    }
                    `}
                >
                    <div className="flex items-center justify-between gap-8">
                        {/* Логотип */}
                        <Link
                            href="/"
                            className="text-white font-medium tracking-tight whitespace-nowrap transition-all duration-300 hover:opacity-70"
                        >
                            Arkitect
                        </Link>

                        {/* Десктоп навигация */}
                        <nav className="hidden md:flex items-center gap-1">
                            {nav.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-white/80 hover:text-white text-sm px-3 py-1.5 rounded-full hover:bg-white/10 transition-all duration-200"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                className="ml-2 bg-white text-black text-sm px-4 py-1.5 rounded-full font-medium hover:bg-white/90 transition-all duration-200"
                            >
                                Связаться
                            </a>
                        </nav>

                        {/* Мобильная кнопка меню */}
                        <button
                            className="md:hidden text-white w-6 h-6 flex items-center justify-center transition-transform duration-300"
                            onClick={() => setOpen(!open)}
                            aria-label="Меню"
                        >
                            <div className="relative w-4 h-4">
                                <span
                                    className={`absolute w-4 h-0.5 bg-white transition-all duration-300 ${
                                        open ? 'top-2 rotate-45' : 'top-1'
                                    }`}
                                />
                                <span
                                    className={`absolute w-4 h-0.5 bg-white top-2 transition-all duration-300 ${
                                        open ? 'opacity-0' : 'opacity-100'
                                    }`}
                                />
                                <span
                                    className={`absolute w-4 h-0.5 bg-white transition-all duration-300 ${
                                        open ? 'top-2 -rotate-45' : 'top-3'
                                    }`}
                                />
                            </div>
                        </button>
                    </div>

                    {/* Мобильное меню (внутри Dynamic Island) */}
                    <div
                        className={`
                            md:hidden overflow-hidden transition-all duration-500
                            ${open ? 'max-h-64 mt-4' : 'max-h-0'}
                        `}
                    >
                        <nav className="flex flex-col gap-1">
                            {nav.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-white/80 hover:text-white text-sm px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                className="mt-2 bg-white text-black text-sm px-4 py-2 rounded-full font-medium hover:bg-white/90 transition-all duration-200 text-center"
                                onClick={() => setOpen(false)}
                            >
                                Связаться
                            </a>
                        </nav>
                    </div>
                </div>
            </header>
            
        </>
    );
}