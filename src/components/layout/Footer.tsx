"use client";

export default function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 w-full h-[600px] bg-[rgb(25,25,25)] text-white z-0 flex flex-col justify-end">
            <div className="max-w-[1875px] w-full mx-auto px-8 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h2 className="text-3xl font-bold">Castle</h2>
                        <p className="mt-4 text-gray-400">
                            Шаблон для Castle.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Навигация</h3>
                        <ul className="mt-4 space-y-2 text-gray-400">
                            <li className="hover:text-white transition-colors cursor-pointer">О нас</li>
                            <li className="hover:text-white transition-colors cursor-pointer">Услуги</li>
                            <li className="hover:text-white transition-colors cursor-pointer">Проекты</li>
                            <li className="hover:text-white transition-colors cursor-pointer">Команда</li>
                            <li className="hover:text-white transition-colors cursor-pointer">Контакты</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Контакты</h3>
                        <ul className="mt-4 space-y-2 text-gray-400">
                            <li>+1 234 567 890</li>
                            <li>hello@arkitect.com</li>
                            <li>г. Москва, ул. Архитекторов</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-800 pt-6 text-sm text-gray-500">
                    © 2025 Castle. Все права защищены.
                </div>
            </div>
        </footer>
    );
}
