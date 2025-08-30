import "./globals.css";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Настройка шрифта Inter от Google Fonts
const inter = Inter({
    subsets: ["latin", "cyrillic"],  // Добавил cyrillic для русских букв
    display: "swap",
});

export const metadata = {
    title: "Arkitect Clone",
    description: "Учебная реализация на Next.js",
};

// layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru" className="scroll-smooth">
        <body className={`${inter.className} bg-black text-white antialiased`}>
        {/* Изменил text-neutral-900 на text-white */}
        <Header />
        <main>{children}</main>
        <Footer />
        </body>
        </html>
    )
}